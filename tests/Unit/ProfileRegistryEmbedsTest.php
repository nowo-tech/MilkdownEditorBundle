<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Tests\Unit;

use Nowo\MilkdownEditorBundle\Embed\EmbedProviders;
use Nowo\MilkdownEditorBundle\ProfileRegistry;
use Nowo\MilkdownEditorBundle\Tests\Unit\Embed\EmbedProvidersTest;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Psr\Log\AbstractLogger;
use Stringable;

use function get_debug_type;
use function is_scalar;
use function json_encode;
use function strtr;

/**
 * 1.21: `embeds.own_origins` read once the container resolved its env placeholders.
 */
final class ProfileRegistryEmbedsTest extends TestCase
{
    private const PROFILE = ['features' => ['toolbar'], 'theme' => 'auto', 'min_height' => '10rem', 'icon_sprite_url' => null, 'icons' => [], 'upload_max_size' => 5, 'upload_accept' => []];

    private const FILES = ['name' => 'files', 'template' => 'https://app.example.com/files/{id}/raw'] + EmbedProvidersTest::YOUTUBE;

    #[Test]
    public function resolvedOriginsAreNormalisedAndProvidersOnThemDropped(): void
    {
        $logger   = $this->logger();
        $registry = new ProfileRegistry(['default' => ['embeds' => ['providers' => [self::FILES, EmbedProvidersTest::YOUTUBE], 'own_origins' => ['HTTPS://App.Example.com:443/', '', null, 'https://app.example.com']]] + self::PROFILE], 'default', $logger);

        $embeds = $registry->get()['embeds'] ?? null;
        self::assertSame(['providers' => [EmbedProvidersTest::YOUTUBE], 'own_origins' => ['https://app.example.com']], $embeds);
        self::assertSame([
            'nowo_milkdown_editor: profiles.default.embeds.own_origins entry #2 is empty; it adds no origin.',
            'nowo_milkdown_editor: profiles.default.embeds.own_origins entry #3 is empty; it adds no origin.',
            'nowo_milkdown_editor: profiles.default.embeds.providers: 1 provider(s) with a template on an own origin dropped.',
        ], $logger->records);
    }

    #[Test]
    public function literalOnlyProfilesAreKeptAsTheyAre(): void
    {
        $logger  = $this->logger();
        $profile = ['embeds' => ['providers' => [EmbedProvidersTest::DOCS], 'own_origins' => ['https://app.example.com']]] + self::PROFILE;
        $plain   = new ProfileRegistry(['default' => $profile, 'bare' => self::PROFILE, 'none' => ['embeds' => ['providers' => []]] + self::PROFILE], 'default', $logger);

        self::assertSame($profile, $plain->get());
        self::assertSame(self::PROFILE, $plain->get('bare'));
        self::assertSame(['providers' => [], 'own_origins' => []], $plain->get('none')['embeds'] ?? null);
        self::assertSame([], $logger->records);
    }

    /**
     * Fail closed: a value that is not one origin (a path, a list in one value, a non-string) turns every provider off
     * and marks the own origins so that a consumer unioning them (or filtering a host port's providers) gets none.
     */
    #[Test]
    public function anUnreadableOriginFailsClosedWithoutLoggingTheValue(): void
    {
        // Audit ZLQ-L1: a value read from a file keeps its newline; it is refused, never kept as an origin.
        foreach (['https://secret-host.example/path', 'https://a.example,https://b.example', 'secret-token', 8443, "https://app.example.com\n", "https://secret-host.example\n"] as $bad) {
            $logger   = $this->logger();
            $registry = new ProfileRegistry(['default' => ['embeds' => ['providers' => [EmbedProvidersTest::YOUTUBE], 'own_origins' => ['https://app.example.com', $bad]]] + self::PROFILE], 'default', $logger);

            $embeds = $registry->get()['embeds'] ?? null;
            self::assertSame(['providers' => [], 'own_origins' => ['https://app.example.com', EmbedProviders::UNREADABLE_OWN_ORIGIN]], $embeds, (string) json_encode($bad));
            self::assertCount(1, $logger->records);
            self::assertStringContainsString('profiles.default.embeds.own_origins entry #2 is not an http(s) origin', $logger->records[0]);
            self::assertStringNotContainsString('secret', $logger->records[0]);

            $own = $embeds['own_origins'];
            self::assertTrue(EmbedProviders::fromUntrusted([EmbedProvidersTest::YOUTUBE], $own)->isEmpty());
            self::assertTrue(EmbedProviders::fromArray([EmbedProvidersTest::YOUTUBE])->withoutOrigins($own)->isEmpty());
        }

        // Without a logger the profile still fails closed.
        $silent = new ProfileRegistry(['default' => ['embeds' => ['providers' => [EmbedProvidersTest::YOUTUBE], 'own_origins' => ['nope']]] + self::PROFILE], 'default');
        self::assertSame([], $silent->get()['embeds']['providers'] ?? null);
    }

    /**
     * A logger keeping each message with its placeholders replaced.
     *
     * @return AbstractLogger&object{records: list<string>}
     */
    private function logger(): AbstractLogger
    {
        return new class extends AbstractLogger {
            /** @var list<string> */
            public array $records = [];

            public function log($level, string|Stringable $message, array $context = []): void
            {
                $replace = [];
                foreach ($context as $key => $value) {
                    $replace['{' . $key . '}'] = is_scalar($value) ? (string) $value : get_debug_type($value);
                }
                $this->records[] = strtr((string) $message, $replace);
            }
        };
    }
}
