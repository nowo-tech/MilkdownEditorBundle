<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Embed;

use function array_diff;
use function array_keys;
use function array_pop;
use function count;
use function implode;
use function in_array;
use function is_string;
use function preg_match;
use function preg_match_all;
use function preg_replace;
use function rawurlencode;
use function sprintf;
use function str_contains;
use function str_replace;
use function str_starts_with;
use function strlen;
use function strpos;
use function strtolower;
use function strtr;
use function substr;

/**
 * 1.20 (ME-EMBEDS): one embed provider of the host's allowlist (`embeds.providers`).
 *
 *     { name: youtube, match: '^https://(?:www\.)?youtube\.com/watch\?v=([\w-]{11})', id: '[\w-]{11}',
 *       template: 'https://www.youtube-nocookie.com/embed/{id}', aspect: '16/9', title: 'Video' }
 *
 * - `name`: the `provider=` value of `::embed{provider=<name> id=<id>}` (a letter, then lower-case letters, digits, "-").
 * - `match`: the pasted URL pattern; it starts with `^https://` and captures the id in one group (`(…)` or `(?<id>…)`).
 * - `id`: the pattern a whole id must match (anchored by the bundle); the Markdown stores only provider and id.
 * - `template`: the https frame URL with `{id}`; the id is URL-encoded into it after it passed `id`.
 * - `aspect`: one of {@see self::ASPECTS} (a class of the stylesheet, never an inline style); `title`: the frame's name.
 *
 * Both patterns are read by PCRE (here) and by the browser's RegExp (the editor), so only the subset both read the
 * same way is accepted: printable ASCII without "#", at most {@see self::MAX_PATTERN_LENGTH} characters, the escapes
 * of {@see self::ESCAPES} (no `\s`: PCRE and RegExp disagree on its characters), groups `(…)`, `(?:…)` and `(?<id>…)`
 * only (no lookaround, flags, verbs, backreferences or POSIX classes), no `{,n}` (a quantifier in recent PCRE, text
 * in RegExp), no alternation outside a group in `match`, and no group repeated by `*`, `+` or `{…}` that holds a
 * quantifier or `|` (nested quantifiers backtrack exponentially: audit ZLN-L3).
 *
 * A template on one of the host's own origins is refused (audit ZLN-M1): with `allow-scripts allow-same-origin`, a
 * same-origin frame can remove its own sandbox.
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
final readonly class EmbedProvider
{
    /** The leaf directive name of an embed (`::embed{provider=… id=…}`). */
    public const DIRECTIVE = 'embed';

    /** Provider names (the `provider=` attribute). */
    public const NAME_PATTERN = '/^[a-z][a-z0-9-]{0,40}$/D';

    /** Aspect ratios the stylesheet has a class for (`nowo-milkdown-embed--16-9`, `nowo-md-embed--16-9`). */
    public const ASPECTS = ['16/9', '4/3', '3/2', '1/1', '21/9', '9/16', '3/4'];

    /** The longest `match` or `id` pattern. */
    public const MAX_PATTERN_LENGTH = 300;

    /** The longest template, URL read by `match`, title and id. */
    public const MAX_TEMPLATE_LENGTH = 500;
    public const MAX_URL_LENGTH      = 2048;
    public const MAX_TITLE_LENGTH    = 120;
    public const MAX_ID_LENGTH       = 128;

    /** At most this many unbounded quantifiers (`*`, `+`, `{n,}`) per pattern (audit ZLN-v-L1). */
    public const MAX_UNBOUNDED = 2;

    /** Characters a pattern may escape with `\` (read the same way by PCRE and RegExp). */
    public const ESCAPES = 'dDwW./-_~+?*()[]{}|^$\\=&%:';

    /** The keys of one entry. */
    public const KEYS = ['name', 'match', 'id', 'template', 'aspect', 'title'];

    /** An https template: a host (optional port), then a path; `{id}` is replaced before this check. */
    private const TEMPLATE_PATTERN = '~^https://[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::[1-9]\d{0,4})?/[^\s"\'<>\\\\^`{}|]*$~iD';

    private function __construct(
        public string $name,
        public string $match,
        public string $id,
        public string $template,
        public string $aspect,
        public string $title,
    ) {
    }

    /**
     * Validates one entry.
     *
     * @param array<mixed> $entry name, match, id, template, aspect (default 16/9) and title (default: the name)
     * @param list<string> $ownOrigins The host's own origins ({@see self::origin()} form): templates on them are refused
     *
     * @throws InvalidEmbedProviderException When a key is unknown or a value breaks the contract
     */
    public static function fromArray(array $entry, array $ownOrigins = []): self
    {
        $unknown = array_diff(array_keys($entry), self::KEYS);
        if ($unknown !== []) {
            throw new InvalidEmbedProviderException(sprintf('Unknown embed provider key "%s". Allowed: %s.', implode('", "', $unknown), implode(', ', self::KEYS)));
        }
        $name = $entry['name'] ?? null;
        if (!is_string($name) || preg_match(self::NAME_PATTERN, $name) !== 1) {
            throw new InvalidEmbedProviderException('An embed provider "name" is a letter, then lower-case letters, digits and "-" (at most 41 characters).');
        }
        $match    = self::pattern($name, 'match', $entry['match'] ?? null);
        $id       = self::pattern($name, 'id', $entry['id'] ?? null);
        $template = $entry['template'] ?? null;
        if (!is_string($template) || !self::isTemplate($template)) {
            throw new InvalidEmbedProviderException(sprintf('Invalid "template" of the embed provider "%s": an https URL (no javascript: or data:) with a host, a path and {id} in the path or query, at most %d characters.', $name, self::MAX_TEMPLATE_LENGTH));
        }
        if (in_array(self::origin($template), $ownOrigins, true)) {
            throw new InvalidEmbedProviderException(sprintf('The "template" of the embed provider "%s" is on one of the host\'s own origins: a same-origin frame can remove its sandbox. Serve embeddable files from a separate origin.', $name));
        }
        $aspect = $entry['aspect'] ?? '16/9';
        if (!is_string($aspect) || !in_array($aspect, self::ASPECTS, true)) {
            throw new InvalidEmbedProviderException(sprintf('Invalid "aspect" of the embed provider "%s". Allowed: %s.', $name, implode(', ', self::ASPECTS)));
        }
        $title = $entry['title'] ?? $name;
        if (!is_string($title) || $title === '' || strlen($title) > self::MAX_TITLE_LENGTH || preg_match('/[\x00-\x1f\x7f]/', $title) === 1) {
            throw new InvalidEmbedProviderException(sprintf('Invalid "title" of the embed provider "%s": 1 to %d characters, no control characters.', $name, self::MAX_TITLE_LENGTH));
        }

        return new self($name, $match, $id, $template, $aspect, $title);
    }

    /**
     * The entry as the editor reads it (the same keys).
     *
     * @return array{name: string, match: string, id: string, template: string, aspect: string, title: string}
     */
    public function toArray(): array
    {
        return ['name' => $this->name, 'match' => $this->match, 'id' => $this->id, 'template' => $this->template, 'aspect' => $this->aspect, 'title' => $this->title];
    }

    /**
     * The origin of an https URL or template, lower case and without the default port (`https://host[:port]`).
     */
    public static function origin(string $url): string
    {
        $origin = strtolower((string) preg_replace('~^(https?://[^/?#]*).*$~is', '$1', $url));

        return (string) preg_replace(['~^(https://[^/]*):443$~D', '~^(http://[^/]*):80$~D'], '$1', $origin);
    }

    /**
     * A host origin as {@see self::origin()} writes it (`http(s)://host[:port]`, a trailing "/" allowed), or null.
     */
    public static function normaliseOrigin(string $origin): ?string
    {
        return preg_match('~^https?://[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::[1-9]\d{0,4})?/?$~iD', $origin) === 1
            ? self::origin($origin)
            : null;
    }

    /**
     * Whether a whole id matches the `id` pattern: 1 to {@see self::MAX_ID_LENGTH} bytes (checked before the pattern
     * runs), not only dots (`.` and `..` would be path segments once encoded: audit ZLN-L1).
     */
    public function acceptsId(string $id): bool
    {
        return $id !== ''
            && strlen($id) <= self::MAX_ID_LENGTH
            && preg_match('/^\.+$/D', $id) !== 1
            && preg_match('#^(?:' . $this->id . ')$#D', $id) === 1;
    }

    /**
     * The id a URL carries for this provider, or null when the URL does not match or its id is refused.
     */
    public function matchUrl(string $url): ?string
    {
        if (strlen($url) > self::MAX_URL_LENGTH || preg_match('#' . $this->match . '#D', $url, $m) !== 1) {
            return null;
        }
        $id = $m['id'] ?? $m[1] ?? '';

        return $this->acceptsId($id) ? $id : null;
    }

    /**
     * The frame URL of an id: the template with the id URL-encoded as JavaScript's `encodeURIComponent` does, or null
     * when the id is refused.
     */
    public function embedUrl(string $id): ?string
    {
        if (!$this->acceptsId($id)) {
            return null;
        }
        $encoded = strtr(rawurlencode($id), ['%21' => '!', '%2A' => '*', '%27' => "'", '%28' => '(', '%29' => ')']);

        return str_replace('{id}', $encoded, $this->template);
    }

    /**
     * The aspect as a class suffix (`16-9`).
     */
    public function aspectClass(): string
    {
        return str_replace('/', '-', $this->aspect);
    }

    /**
     * A valid `match` or `id` pattern.
     *
     * @throws InvalidEmbedProviderException When it is refused
     */
    private static function pattern(string $name, string $key, mixed $pattern): string
    {
        $error = is_string($pattern) ? self::invalidPattern($pattern, $key === 'match') : 'it must be a string';
        if ($error !== null || !is_string($pattern)) {
            throw new InvalidEmbedProviderException(sprintf('Invalid "%s" pattern of the embed provider "%s": %s.', $key, $name, $error));
        }

        return $pattern;
    }

    /**
     * An https template with `{id}` only in its path or query: never in the scheme, host or port, nor in a fragment
     * (audit ZLN-L2).
     */
    private static function isTemplate(string $template): bool
    {
        $path     = strpos($template, '/', 8);
        $first    = strpos($template, '{id}');
        $fragment = strpos($template, '#');

        return strlen($template) <= self::MAX_TEMPLATE_LENGTH
            && str_starts_with($template, 'https://')
            && $path !== false && $first !== false && $first > $path
            && ($fragment === false || strpos($template, '{id}', $fragment) === false)
            && preg_match(self::TEMPLATE_PATTERN, str_replace('{id}', 'id', $template)) === 1;
    }

    /**
     * Why a pattern is refused, or null.
     *
     * @param bool $match Whether it is the URL pattern (anchored at https, one capturing group)
     */
    private static function invalidPattern(string $pattern, bool $match): ?string
    {
        if ($pattern === '' || strlen($pattern) > self::MAX_PATTERN_LENGTH || preg_match('/^[\x20-\x7e]+$/D', $pattern) !== 1 || str_contains($pattern, '#')) {
            return '1 to ' . self::MAX_PATTERN_LENGTH . ' printable ASCII characters, without "#"';
        }
        preg_match_all('/\\\\(.?)/s', $pattern, $escapes);
        foreach ($escapes[1] as $escaped) {
            if ($escaped === '' || !str_contains(self::ESCAPES, $escaped)) {
                return 'only the escapes \d \w (and upper case) and of punctuation are accepted (no \s: PCRE and RegExp disagree on it)';
            }
        }
        // Without its escapes: `\(` is not a group and `\^` is not an anchor.
        $bare = (string) preg_replace('/\\\\./s', '', $pattern);
        if (preg_match('/\(\?(?!:|<id>)/', $bare) === 1 || str_contains($bare, '(*') || str_contains($bare, '[:') || str_contains($bare, '[]') || str_contains($bare, '[^]')) {
            return 'only (…), (?: and (?<id> groups are accepted (no lookaround, flags, verbs, other named groups, POSIX classes or classes starting with ])';
        }
        if (str_contains($bare, '{,')) {
            return '{,n} is read differently by PCRE and RegExp: write {0,n}';
        }
        [$groups, $alternation, $nested, $unbounded] = self::scan($bare);
        if ($nested) {
            return 'a group repeated by *, + or {…} must not hold a quantifier or | (nested quantifiers backtrack exponentially)';
        }
        if ($unbounded > self::MAX_UNBOUNDED) {
            return 'at most ' . self::MAX_UNBOUNDED . ' unbounded quantifiers (*, +, {n,}) (chained ones backtrack polynomially)';
        }
        if ($match && !str_starts_with($pattern, '^https://')) {
            return 'it must start with ^https://';
        }
        if ($match && ($groups !== 1 || $alternation)) {
            return 'it needs exactly one capturing group (the id), and alternation (|) only inside a group';
        }
        if (!$match && $groups !== 0) {
            return 'only (?: groups are accepted';
        }
        if (@preg_match('#' . $pattern . '#D', '') === false) {
            return 'it is not a valid regular expression';
        }

        return null;
    }

    /**
     * In a pattern without its escapes: the capturing groups, whether a `|` stands outside every group and class, and
     * whether a group repeated by `*`, `+` or `{…}` holds a quantifier or a `|` (nested quantifiers, audit ZLN-L3), and
     * the number of unbounded quantifiers `*`, `+` and `{n,}`, in groups too (audit ZLN-v-L1).
     *
     * @return array{int, bool, bool, int}
     */
    private static function scan(string $bare): array
    {
        $class       = false;
        $groups      = 0;
        $alternation = false;
        $nested      = false;
        $unbounded   = 0;
        /** @var list<bool> $risky Per open group: whether it holds a quantifier or a "|" so far */
        $risky = [];
        $len   = strlen($bare);
        for ($i = 0; $i < $len; ++$i) {
            $char = $bare[$i];
            if ($class) {
                $class = $char !== ']';
            } elseif ($char === '[') {
                $class = true;
            } elseif ($char === '(') {
                $risky[] = false;
                $groups += ($bare[$i + 1] ?? '') !== '?' || str_starts_with(substr($bare, $i), '(?<id>') ? 1 : 0;
                // Skip the "?" of "(?:" and "(?<id>": it is not a quantifier.
                $i += ($bare[$i + 1] ?? '') === '?' ? 1 : 0;
            } elseif ($char === ')') {
                $inner  = $risky === [] ? false : array_pop($risky);
                $next   = $bare[$i + 1] ?? '';
                $nested = $nested || ($inner && in_array($next, ['*', '+', '{'], true));
                // The group itself (repeated or not) makes its parent hold what it holds.
                self::mark($risky, $inner || $next === '*' || $next === '+' || $next === '{' || $next === '?');
            } elseif ($char === '|') {
                $alternation = $alternation || $risky === [];
                self::mark($risky, true);
            } elseif (in_array($char, ['*', '+', '?', '{'], true)) {
                $unbounded += $char === '*' || $char === '+' || preg_match('/^\{\d+,\}/', substr($bare, $i)) === 1 ? 1 : 0;
                self::mark($risky, true);
            }
        }

        return [$groups, $alternation, $nested, $unbounded];
    }

    /**
     * Marks the innermost open group as holding a quantifier or a "|".
     *
     * @param list<bool> $risky
     */
    private static function mark(array &$risky, bool $value): void
    {
        if ($value && $risky !== []) {
            $risky[count($risky) - 1] = true;
        }
    }
}
