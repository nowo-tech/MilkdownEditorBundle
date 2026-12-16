<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Embed;

use function array_keys;
use function array_map;
use function array_values;
use function count;
use function is_array;
use function is_string;
use function sort;
use function sprintf;

/**
 * 1.20 (ME-EMBEDS): the host's allowlist of embed providers, and the server-side check of an embed directive.
 *
 * The stored form of an embed is the leaf directive `::embed{provider=<name> id=<id>}`: provider and id only, never a
 * URL. {@see self::resolveAttributes()} accepts exactly those two attributes, a known provider and an id that matches
 * its `id` pattern, and rebuilds the frame URL from the template; anything else is refused (null), so a renderer
 * outputs text or a link and never a frame. The editor applies the same rules, and a host renderer (a
 * `DirectiveRendererInterface` for `embed`) can reuse this class with the same providers.
 *
 * Immutable: safe to keep in a service of a kept-alive worker.
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
final readonly class EmbedProviders
{
    /** At most this many providers. */
    public const MAX_PROVIDERS = 20;

    /**
     * @param array<string, EmbedProvider> $providers By name
     */
    private function __construct(private array $providers)
    {
    }

    /**
     * No providers (embeds stay off).
     */
    public static function none(): self
    {
        return new self([]);
    }

    /**
     * Strict: the configuration or a form option. Every entry must be valid and names unique.
     *
     * @param array<mixed> $entries The `embeds.providers` list
     *
     * @throws InvalidEmbedProviderException When an entry is invalid, a name repeats or there are too many
     */
    public static function fromArray(array $entries): self
    {
        if (count($entries) > self::MAX_PROVIDERS) {
            throw new InvalidEmbedProviderException(sprintf('At most %d embed providers are accepted.', self::MAX_PROVIDERS));
        }
        $providers = [];
        foreach ($entries as $entry) {
            if (!is_array($entry)) {
                throw new InvalidEmbedProviderException('Each embed provider is a map with name, match, id, template, aspect and title.');
            }
            $provider = EmbedProvider::fromArray($entry);
            if (isset($providers[$provider->name])) {
                throw new InvalidEmbedProviderException(sprintf('The embed provider "%s" is defined twice.', $provider->name));
            }
            $providers[$provider->name] = $provider;
        }

        return new self($providers);
    }

    /**
     * Lenient (REQ-RUNTIME-004 rule 9): values from a host port. Invalid entries, repeated names and entries past
     * {@see self::MAX_PROVIDERS} are dropped, so a bad stored value never makes anything embeddable and never breaks
     * the page.
     */
    public static function fromUntrusted(mixed $entries): self
    {
        $providers = [];
        foreach (is_array($entries) ? $entries : [] as $entry) {
            if (count($providers) >= self::MAX_PROVIDERS) {
                break;
            }
            try {
                $provider = is_array($entry) ? EmbedProvider::fromArray($entry) : null;
            } catch (InvalidEmbedProviderException) {
                $provider = null;
            }
            if ($provider instanceof EmbedProvider && !isset($providers[$provider->name])) {
                $providers[$provider->name] = $provider;
            }
        }

        return new self($providers);
    }

    /**
     * Whether there is no provider.
     */
    public function isEmpty(): bool
    {
        return $this->providers === [];
    }

    /**
     * The providers, in order.
     *
     * @return list<EmbedProvider>
     */
    public function all(): array
    {
        return array_values($this->providers);
    }

    /**
     * The provider named `$name`, or null.
     */
    public function get(string $name): ?EmbedProvider
    {
        return $this->providers[$name] ?? null;
    }

    /**
     * The providers as the editor reads them (`embeds.providers`).
     *
     * @return list<array{name: string, match: string, id: string, template: string, aspect: string, title: string}>
     */
    public function toArray(): array
    {
        return array_map(static fn (EmbedProvider $p): array => $p->toArray(), array_values($this->providers));
    }

    /**
     * The embed of a pasted URL: the first provider whose `match` reads an accepted id, or null (the URL stays a link).
     */
    public function match(string $url): ?ResolvedEmbed
    {
        foreach ($this->providers as $provider) {
            $id = $provider->matchUrl($url);
            if ($id !== null) {
                return $this->resolve($provider->name, $id);
            }
        }

        return null;
    }

    /**
     * The embed of a provider name and an id, or null (unknown provider, or an id its pattern refuses).
     */
    public function resolve(string $provider, string $id): ?ResolvedEmbed
    {
        $known = $this->providers[$provider] ?? null;
        $url   = $known?->embedUrl($id);

        return $known instanceof EmbedProvider && $url !== null ? new ResolvedEmbed($known, $id, $url) : null;
    }

    /**
     * The embed of a directive's attributes: exactly `provider` and `id` (any other attribute refuses it), or null.
     *
     * @param array<array-key, mixed> $attributes The `{…}` attributes of `::embed`
     */
    public function resolveAttributes(array $attributes): ?ResolvedEmbed
    {
        $keys = array_map('strval', array_keys($attributes));
        sort($keys);
        $provider = $attributes['provider'] ?? null;
        $id       = $attributes['id'] ?? null;
        if ($keys !== ['id', 'provider'] || !is_string($provider) || !is_string($id)) {
            return null;
        }

        return $this->resolve($provider, $id);
    }
}
