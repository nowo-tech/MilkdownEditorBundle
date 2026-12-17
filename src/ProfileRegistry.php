<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle;

use InvalidArgumentException;
use Nowo\MilkdownEditorBundle\Embed\EmbedProvider;
use Nowo\MilkdownEditorBundle\Embed\EmbedProviders;
use Psr\Log\LoggerInterface;

use function array_filter;
use function array_values;
use function count;
use function in_array;
use function is_array;
use function is_string;
use function sprintf;

/**
 * Named editor profiles from `nowo_milkdown_editor.profiles` (REQ-CFG-001).
 *
 * @phpstan-type Profile array{features: list<string>, theme: string, min_height: string, icon_sprite_url: ?string, icons: list<string>, upload_max_size: int, upload_accept: list<string>, mention_display?: string, icon_catalog?: bool, toolbar_icons?: bool, menu_icons?: bool, action_bar_insert?: list<string>, upload_accept_images?: list<string>, upload_accept_files?: list<string>, embeds?: array{providers: list<array<string, mixed>>, own_origins?: list<string>}}
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
final readonly class ProfileRegistry
{
    /** @var array<string, Profile> */
    private array $profiles;

    /**
     * 1.21: each profile's `embeds` is read once its env placeholders are resolved ({@see self::resolveEmbeds()}).
     * The container builds this service once per process and env values are process-wide, so keeping the resolved
     * profiles is safe in a kept-alive worker (nothing static, nothing per request).
     *
     * @param array<string, array<string, mixed>> $profiles Profiles by name (as {@see Profile}, except that `embeds.own_origins` holds the resolved env values)
     * @param string $defaultProfile Name of the profile used when none is given
     * @param LoggerInterface|null $logger 1.21: warns about an `embeds.own_origins` value that is not an origin (never the value)
     */
    public function __construct(
        array $profiles,
        private string $defaultProfile,
        ?LoggerInterface $logger = null,
    ) {
        foreach ($profiles as $name => $profile) {
            if (is_array($profile['embeds'] ?? null)) {
                $profile['embeds'] = $this->resolveEmbeds($name, $profile['embeds'], $logger);
            }
            $profiles[$name] = $profile;
        }
        /** @var array<string, Profile> $resolved */
        $resolved       = $profiles;
        $this->profiles = $resolved;
    }

    /**
     * 1.21: a profile's `embeds` once the container has resolved its env placeholders. The configuration validates
     * literal `own_origins` at compile time; an entry written as an env placeholder (`%env(APP_ORIGIN)%`) is checked
     * here, with the same rules: one http(s) origin per entry (no list in one value), lower-cased, default port and
     * trailing "/" removed, nothing after the last character (a trailing newline, e.g. from a file, is refused: use the
     * `trim` env processor). An entry that resolves to an empty string or null adds no origin (an optional variable
     * left empty), with a notice. Any other value fails closed: a warning names the profile and the entry (never its value) and the
     * profile's own origins carry {@see EmbedProviders::UNREADABLE_OWN_ORIGIN}, so no provider is accepted — neither
     * the profile's nor the host port's, nor by a consumer that unions the own origins of every profile. Dropping only
     * the bad entry would let a provider on that origin frame the host itself. The profile's providers are checked
     * again against the resolved origins: one on an own origin is dropped, with a warning.
     *
     * @param array<mixed> $embeds The profile's `embeds`, env values resolved
     *
     * @return array{providers: list<mixed>, own_origins: list<string>}
     */
    private function resolveEmbeds(string $profile, array $embeds, ?LoggerInterface $logger): array
    {
        $own        = [];
        $unreadable = false;
        $index      = 0;
        $origins    = $embeds['own_origins'] ?? [];
        foreach (is_array($origins) ? $origins : [$origins] as $origin) {
            ++$index;
            if ($origin === '' || $origin === null) {
                $logger?->notice('nowo_milkdown_editor: profiles.{profile}.embeds.own_origins entry #{index} is empty; it adds no origin.', ['profile' => $profile, 'index' => $index]);

                continue;
            }
            $normal = is_string($origin) ? EmbedProvider::normaliseOrigin($origin) : null;
            if ($normal === null) {
                $logger?->warning('nowo_milkdown_editor: profiles.{profile}.embeds.own_origins entry #{index} is not an http(s) origin (the value is not shown); the embeds of the profile are off.', ['profile' => $profile, 'index' => $index]);
                $unreadable = true;
            } elseif (!in_array($normal, $own, true)) {
                $own[] = $normal;
            }
        }
        if ($unreadable) {
            return ['providers' => [], 'own_origins' => [...$own, EmbedProviders::UNREADABLE_OWN_ORIGIN]];
        }
        $configured = is_array($embeds['providers'] ?? null) ? array_values($embeds['providers']) : [];
        $providers  = array_values(array_filter($configured, static fn (mixed $p): bool => !is_array($p) || !is_string($p['template'] ?? null) || !in_array(EmbedProvider::origin($p['template']), $own, true)));
        if (count($providers) !== count($configured)) {
            $logger?->warning('nowo_milkdown_editor: profiles.{profile}.embeds.providers: {count} provider(s) with a template on an own origin dropped.', ['profile' => $profile, 'count' => count($configured) - count($providers)]);
        }

        return ['providers' => $providers, 'own_origins' => $own];
    }

    /**
     * Returns the profile `$name` (null: the default profile).
     *
     * @throws InvalidArgumentException When the profile does not exist
     *
     * @return Profile
     */
    public function get(?string $name = null): array
    {
        $name ??= $this->defaultProfile;
        if (!isset($this->profiles[$name])) {
            throw new InvalidArgumentException(sprintf('Unknown Milkdown editor profile "%s". Available profiles: %s.', $name, implode(', ', $this->names())));
        }

        return $this->profiles[$name];
    }

    /**
     * Whether a profile named `$name` exists.
     */
    public function has(string $name): bool
    {
        return isset($this->profiles[$name]);
    }

    /**
     * Profile names, in configuration order.
     *
     * @return list<string>
     */
    public function names(): array
    {
        return array_keys($this->profiles);
    }

    /**
     * Name of the default profile.
     */
    public function defaultName(): string
    {
        return $this->defaultProfile;
    }
}
