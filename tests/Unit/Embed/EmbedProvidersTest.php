<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Tests\Unit\Embed;

use Nowo\MilkdownEditorBundle\Embed\EmbedProvider;
use Nowo\MilkdownEditorBundle\Embed\EmbedProviders;
use Nowo\MilkdownEditorBundle\Embed\InvalidEmbedProviderException;
use Nowo\MilkdownEditorBundle\Embed\ResolvedEmbed;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;

use function str_repeat;

/**
 * 1.20 (ME-EMBEDS): the provider contract and the server-side check of `::embed{provider=… id=…}`.
 */
final class EmbedProvidersTest extends TestCase
{
    public const YOUTUBE = [
        'name'     => 'youtube',
        'match'    => '^https://(?:www\.)?youtube\.com/watch\?v=([\w-]{11})',
        'id'       => '[\w-]{11}',
        'template' => 'https://www.youtube-nocookie.com/embed/{id}',
        'aspect'   => '16/9',
        'title'    => 'Video',
    ];

    public const DOCS = [
        'name'     => 'docs',
        'match'    => '^https://docs\.example\.com/d/(?<id>[\w ~.-]{1,40})/view',
        'id'       => '[\w ~.-]{1,40}',
        'template' => 'https://viewer.example.com:8443/v?doc={id}&mode=embed',
    ];

    #[Test]
    public function aValidProviderKeepsItsValuesAndDefaults(): void
    {
        $docs = EmbedProvider::fromArray(self::DOCS);
        self::assertSame(['name' => 'docs', 'match' => self::DOCS['match'], 'id' => self::DOCS['id'], 'template' => self::DOCS['template'], 'aspect' => '16/9', 'title' => 'docs'], $docs->toArray());
        self::assertSame('16-9', $docs->aspectClass());
        self::assertSame('4-3', EmbedProvider::fromArray(['aspect' => '4/3'] + self::YOUTUBE)->aspectClass());
    }

    /**
     * @return iterable<string, array{array<mixed>, string}>
     */
    public static function invalidEntries(): iterable
    {
        yield 'unknown key' => [['src' => 'x'] + self::YOUTUBE, 'Unknown embed provider key "src"'];
        yield 'bad name' => [['name' => 'You Tube'] + self::YOUTUBE, 'An embed provider "name"'];
        yield 'missing name' => [['match' => 'x'], 'An embed provider "name"'];
        yield 'match not a string' => [['match' => 1] + self::YOUTUBE, 'it must be a string'];
        yield 'match without https' => [['match' => '^http://x\.com/(\w+)'] + self::YOUTUBE, 'it must start with ^https://'];
        yield 'match not anchored' => [['match' => 'https://x\.com/(\w+)'] + self::YOUTUBE, 'it must start with ^https://'];
        yield 'match without a group' => [['match' => '^https://x\.com/\w+'] + self::YOUTUBE, 'exactly one capturing group'];
        yield 'match with two groups' => [['match' => '^https://x\.com/(\w+)/(\w+)'] + self::YOUTUBE, 'exactly one capturing group'];
        yield 'match with top-level alternation' => [['match' => '^https://x\.com/(\w+)|https://evil\.com/(?:x)'] + self::YOUTUBE, 'alternation'];
        yield 'match with a lookahead' => [['match' => '^https://x\.com/(?=a)(\w+)'] + self::YOUTUBE, 'only (…), (?: and (?<id> groups'];
        yield 'match with another named group' => [['match' => '^https://x\.com/(?<v>\w+)'] + self::YOUTUBE, 'only (…), (?: and (?<id> groups'];
        yield 'match with a verb' => [['match' => '^https://x\.com/(*ACCEPT)(\w+)'] + self::YOUTUBE, 'only (…), (?: and (?<id> groups'];
        yield 'match with a POSIX class' => [['match' => '^https://x\.com/([[:alpha:]]+)'] + self::YOUTUBE, 'only (…), (?: and (?<id> groups'];
        yield 'match with a backreference' => [['match' => '^https://x\.com/(\w)\1'] + self::YOUTUBE, 'only the escapes'];
        yield 'match with a trailing backslash' => [['match' => '^https://x\.com/(\w+)\\'] + self::YOUTUBE, 'only the escapes'];
        yield 'match with #' => [['match' => '^https://x\.com/#(\w+)'] + self::YOUTUBE, 'without "#"'];
        yield 'match too long' => [['match' => '^https://x\.com/(\w+)' . str_repeat('a', 300)] + self::YOUTUBE, 'printable ASCII'];
        yield 'match with non-ASCII' => [['match' => '^https://x\.com/(é+)'] + self::YOUTUBE, 'printable ASCII'];
        yield 'match that does not compile' => [['match' => '^https://x\.com/(\w+)[a-'] + self::YOUTUBE, 'not a valid regular expression'];
        yield 'empty id' => [['id' => ''] + self::YOUTUBE, 'Invalid "id" pattern'];
        yield 'id with a capturing group' => [['id' => '(\w+)'] + self::YOUTUBE, 'only (?: groups'];
        yield 'id not a string' => [['id' => null] + self::YOUTUBE, 'Invalid "id" pattern'];
        yield 'http template' => [['template' => 'http://www.youtube-nocookie.com/embed/{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'javascript template' => [['template' => 'javascript:alert("{id}")'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'data template' => [['template' => 'data:text/html,{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'template without id' => [['template' => 'https://www.youtube-nocookie.com/embed/'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'template without a path' => [['template' => 'https://{id}.example.com'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'template with userinfo' => [['template' => 'https://a@b.example.com/{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'template too long' => [['template' => 'https://a.example.com/' . str_repeat('x', 500) . '{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield 'template not a string' => [['template' => ['x']] + self::YOUTUBE, 'Invalid "template"'];
        yield 'unknown aspect' => [['aspect' => '5/4'] + self::YOUTUBE, 'Invalid "aspect"'];
        yield 'empty title' => [['title' => ''] + self::YOUTUBE, 'Invalid "title"'];
        yield 'title with a control character' => [['title' => "a\nb"] + self::YOUTUBE, 'Invalid "title"'];
        yield 'title too long' => [['title' => str_repeat('t', 121)] + self::YOUTUBE, 'Invalid "title"'];
    }

    /**
     * @param array<mixed> $entry
     */
    #[Test]
    #[DataProvider('invalidEntries')]
    public function anInvalidProviderIsRefused(array $entry, string $message): void
    {
        $this->expectException(InvalidEmbedProviderException::class);
        $this->expectExceptionMessage($message);
        EmbedProvider::fromArray($entry);
    }

    #[Test]
    public function theListIsStrictInConfigurationAndLenientFromAPort(): void
    {
        self::assertTrue(EmbedProviders::none()->isEmpty());
        $providers = EmbedProviders::fromArray([self::YOUTUBE, self::DOCS]);
        self::assertFalse($providers->isEmpty());
        self::assertSame(['youtube', 'docs'], array_map(static fn (EmbedProvider $p): string => $p->name, $providers->all()));
        self::assertSame('Video', $providers->get('youtube')?->title);
        self::assertNull($providers->get('evil'));
        self::assertCount(2, $providers->toArray());

        $lenient = EmbedProviders::fromUntrusted([self::YOUTUBE, 'x', ['name' => 'bad'], self::YOUTUBE, self::DOCS]);
        self::assertSame(['youtube', 'docs'], array_column($lenient->toArray(), 'name'));
        self::assertTrue(EmbedProviders::fromUntrusted('not a list')->isEmpty());
        $many = [];
        for ($i = 0; $i < 25; ++$i) {
            $many[] = ['name' => 'p' . $i] + self::YOUTUBE;
        }
        self::assertCount(20, EmbedProviders::fromUntrusted($many)->all());

        foreach ([[$many, 'At most 20'], [[self::YOUTUBE, self::YOUTUBE], 'defined twice'], [['x'], 'Each embed provider is a map']] as [$entries, $message]) {
            try {
                EmbedProviders::fromArray($entries);
                self::fail('Expected an exception for ' . $message);
            } catch (InvalidEmbedProviderException $e) {
                self::assertStringContainsString($message, $e->getMessage());
            }
        }
    }

    #[Test]
    public function aPastedUrlMatchesOnlyWithAnAcceptedId(): void
    {
        $providers = EmbedProviders::fromArray([self::YOUTUBE, self::DOCS]);
        $embed     = $providers->match('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=1');
        self::assertInstanceOf(ResolvedEmbed::class, $embed);
        self::assertSame('youtube', $embed->provider->name);
        self::assertSame('dQw4w9WgXcQ', $embed->id);
        self::assertSame('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ', $embed->url);
        self::assertSame('report 1', $providers->match('https://docs.example.com/d/report 1/view')?->id);
        self::assertNull($providers->match('https://evil.example.com/watch?v=dQw4w9WgXcQ'));
        self::assertNull($providers->match('https://www.youtube.com/watch?v=dQw4w9WgXcQ' . str_repeat('x', 2100)));
        $optional = EmbedProvider::fromArray(['match' => '^https://y\.com/(\w+)?'] + self::YOUTUBE);
        self::assertNull($optional->matchUrl('https://y.com/'));
    }

    #[Test]
    public function theIdIsEncodedLikeEncodeUriComponentAfterItsPattern(): void
    {
        $docs = EmbedProvider::fromArray(self::DOCS);
        self::assertSame('https://viewer.example.com:8443/v?doc=a%20b~c.d-e&mode=embed', $docs->embedUrl('a b~c.d-e'));
        self::assertNull($docs->embedUrl('a/b'));
        self::assertNull($docs->embedUrl(''));
        self::assertFalse($docs->acceptsId(str_repeat('a', 201)));
        $loose = EmbedProvider::fromArray(['id' => '.{1,60}'] + self::DOCS);
        self::assertSame('https://viewer.example.com:8443/v?doc=..%2Fx%3Fy%23z%26%22%3Ca%3E!*\'()&mode=embed', $loose->embedUrl('../x?y#z&"<a>!*\'()'));
    }

    #[Test]
    public function aDirectiveResolvesWithExactlyProviderAndId(): void
    {
        $providers = EmbedProviders::fromArray([self::YOUTUBE]);
        self::assertSame('https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ', $providers->resolveAttributes(['provider' => 'youtube', 'id' => 'dQw4w9WgXcQ'])?->url);
        self::assertSame('dQw4w9WgXcQ', $providers->resolveAttributes(['id' => 'dQw4w9WgXcQ', 'provider' => 'youtube'])?->id);
        self::assertNull($providers->resolveAttributes(['provider' => 'youtube', 'id' => 'dQw4w9WgXcQ', 'src' => 'https://evil.example.com/']));
        self::assertNull($providers->resolveAttributes(['provider' => 'youtube']));
        self::assertNull($providers->resolveAttributes(['provider' => 'youtube', 'id' => 5]));
        self::assertNull($providers->resolveAttributes(['provider' => 'evil', 'id' => 'dQw4w9WgXcQ']));
        self::assertNull($providers->resolveAttributes(['provider' => 'youtube', 'id' => 'x" onload="alert(1)']));
        self::assertNull($providers->resolve('youtube', 'short'));
    }
}
