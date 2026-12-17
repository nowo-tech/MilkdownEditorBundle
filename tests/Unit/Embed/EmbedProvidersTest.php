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
        yield 'match with \\s' => [['match' => '^https://x\.com/([\s\w]+)'] + self::YOUTUBE, 'no \\s'];
        yield 'match with {,n}' => [['match' => '^https://x\.com/(\w{,3})'] + self::YOUTUBE, '{,n}'];
        yield 'ReDoS PoC: nested quantifier in match' => [['match' => '^https://x\.com/((?:a+)*)'] + self::YOUTUBE, 'nested quantifiers'];
        yield 'ReDoS PoC: (?:a+)* id' => [['id' => '(?:a+)*b'] + self::YOUTUBE, 'nested quantifiers'];
        yield 'ReDoS: alternation repeated' => [['id' => '(?:a|aa)+'] + self::YOUTUBE, 'nested quantifiers'];
        yield 'ReDoS: bounded repeat of a quantifier' => [['id' => '(?:\w{1,5}-){1,9}'] + self::YOUTUBE, 'nested quantifiers'];
        yield 'ReDoS: nested groups' => [['id' => '(?:(?:\w+)?)*'] + self::YOUTUBE, 'nested quantifiers'];
        yield 'ReDoS PoC: chained \\w* in id' => [['id' => '\w*\w*\w*\w*\w*\w*!'] + self::YOUTUBE, 'at most 2 unbounded quantifiers'];
        yield 'ReDoS: three unbounded quantifiers in groups' => [['id' => 'a+(?:b*)c{2,}'] + self::YOUTUBE, 'at most 2 unbounded quantifiers'];
        yield 'ReDoS: chained quantifiers in match' => [['match' => '^https://x\.com/\w*/\w+/(\w+)'] + self::YOUTUBE, 'at most 2 unbounded quantifiers'];
        yield 'template port with a leading zero' => [['template' => 'https://a.example.com:0443/{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield '{id} in the host' => [['template' => 'https://{id}.example.com/x'] + self::YOUTUBE, 'Invalid "template"'];
        yield '{id} in the port' => [['template' => 'https://a.example.com:{id}/x'] + self::YOUTUBE, 'Invalid "template"'];
        yield '{id} in the host and path' => [['template' => 'https://a{id}.example.com/{id}'] + self::YOUTUBE, 'Invalid "template"'];
        yield '{id} in the fragment' => [['template' => 'https://a.example.com/x#{id}'] + self::YOUTUBE, 'Invalid "template"'];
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
        self::assertTrue($docs->acceptsId(str_repeat('a', 40)));
        $long = EmbedProvider::fromArray(['id' => '\w{1,300}'] + self::DOCS);
        self::assertTrue($long->acceptsId(str_repeat('a', 128)));
        self::assertFalse($long->acceptsId(str_repeat('a', 129)));
        $loose = EmbedProvider::fromArray(['id' => '.{1,60}'] + self::DOCS);
        self::assertSame('https://viewer.example.com:8443/v?doc=..%2Fx%3Fy%23z%26%22%3Ca%3E!*\'()&mode=embed', $loose->embedUrl('../x?y#z&"<a>!*\'()'));
    }

    #[Test]
    public function idsMadeOnlyOfDotsAreRefused(): void
    {
        $docs = EmbedProvider::fromArray(self::DOCS);
        foreach (['.', '..', '...'] as $id) {
            self::assertFalse($docs->acceptsId($id), $id);
            self::assertNull($docs->embedUrl($id), $id);
        }
        self::assertSame('https://viewer.example.com:8443/v?doc=.a.&mode=embed', $docs->embedUrl('.a.'));
    }

    #[Test]
    public function safeGroupsAreStillAccepted(): void
    {
        $documented = '^https://(?:www\.|m\.)?youtube\.com/watch\?v=([\w-]{11})';
        self::assertSame($documented, EmbedProvider::fromArray(['match' => $documented] + self::YOUTUBE)->match);
        self::assertSame('\w+-\w*', EmbedProvider::fromArray(['id' => '\w+-\w*'] + self::YOUTUBE)->id);
        foreach (['(?:www\.|m\.)?y', '(?:ab)?c', '(?:[a-z]\.)+x', '[\w-]{11}', '(?:a|b)c', '\w+(?:-\w+)?'] as $id) {
            self::assertSame($id, EmbedProvider::fromArray(['id' => $id] + self::YOUTUBE)->id, $id);
        }
    }

    #[Test]
    public function templatesOnTheHostsOwnOriginsAreRefused(): void
    {
        self::assertSame('https://app.example.com', EmbedProvider::normaliseOrigin('HTTPS://App.Example.com:443/'));
        self::assertSame('http://localhost:8000', EmbedProvider::normaliseOrigin('http://localhost:8000'));
        self::assertSame('http://a.example.com', EmbedProvider::normaliseOrigin('http://a.example.com:80'));
        self::assertNull(EmbedProvider::normaliseOrigin('https://a.example.com/path'));
        self::assertNull(EmbedProvider::normaliseOrigin('ftp://a.example.com'));
        self::assertNull(EmbedProvider::normaliseOrigin('https://app.example.com:0443'));
        self::assertNull(EmbedProvider::normaliseOrigin('https://app.example.com:0'));
        self::assertSame('https://viewer.example.com:8443', EmbedProvider::origin(self::DOCS['template']));

        $own = ['template' => 'https://App.example.com:443/files/{id}/raw'] + self::YOUTUBE;
        try {
            EmbedProviders::fromArray([$own], ['https://app.example.com']);
            self::fail('A template on an own origin must be refused');
        } catch (InvalidEmbedProviderException $e) {
            self::assertStringContainsString('own origins', $e->getMessage());
        }
        self::assertTrue(EmbedProviders::fromUntrusted([$own], ['https://app.example.com/', 42, 'not an origin'])->isEmpty());
        self::assertFalse(EmbedProviders::fromArray([$own], ['https://other.example.com'])->isEmpty());

        $providers = EmbedProviders::fromArray([$own, self::DOCS]);
        self::assertSame(['docs'], array_column($providers->withoutOrigins(['https://app.example.com'])->toArray(), 'name'));
        self::assertCount(2, $providers->withoutOrigins([])->all());
    }

    #[Test]
    public function aLabelledDirectiveIsRefusedLikeTheEditorDoes(): void
    {
        $providers  = EmbedProviders::fromArray([self::YOUTUBE]);
        $attributes = ['provider' => 'youtube', 'id' => 'dQw4w9WgXcQ'];
        self::assertSame('dQw4w9WgXcQ', $providers->resolveDirective('', $attributes)?->id);
        self::assertNull($providers->resolveDirective('Watch', $attributes));
        self::assertNull($providers->resolveDirective('', ['src' => 'x'] + $attributes));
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

    /** 1.21: an own origin that could not be read accepts no provider anywhere (fail closed). */
    #[Test]
    public function anUnreadableOwnOriginAcceptsNoProvider(): void
    {
        $own = ['https://app.example.com', EmbedProviders::UNREADABLE_OWN_ORIGIN];
        self::assertTrue(EmbedProviders::fromUntrusted([self::YOUTUBE, self::DOCS], $own)->isEmpty());
        self::assertTrue(EmbedProviders::fromArray([self::YOUTUBE])->withoutOrigins($own)->isEmpty());
        self::assertNull(EmbedProviders::fromUntrusted([self::YOUTUBE], $own)->resolveDirective('', ['provider' => 'youtube', 'id' => 'dQw4w9WgXcQ']));
        // Other invalid entries are still ignored (an unparsable request host does not turn embeds off).
        self::assertCount(2, EmbedProviders::fromUntrusted([self::YOUTUBE, self::DOCS], ['https://[::1]', 'nope'])->all());

        $this->expectException(InvalidEmbedProviderException::class);
        $this->expectExceptionMessage('could not be read');
        EmbedProviders::fromArray([self::YOUTUBE], $own);
    }

    /** Audit ZLQ-L1: `$` never accepts a trailing newline in an origin, a template or a name. */
    #[Test]
    public function aTrailingNewlineIsRefused(): void
    {
        self::assertSame('https://app.example.com', EmbedProvider::normaliseOrigin('https://app.example.com/'));
        self::assertNull(EmbedProvider::normaliseOrigin("https://app.example.com\n"));
        self::assertNull(EmbedProvider::normaliseOrigin("https://app.example.com/\n"));
        self::assertSame('https://app.example.com:443' . "\n", EmbedProvider::origin("https://app.example.com:443\n"));
        foreach ([['template' => "https://www.youtube-nocookie.com/embed/{id}\n"], ['name' => "youtube\n"]] as $override) {
            try {
                EmbedProvider::fromArray($override + self::YOUTUBE);
                self::fail('Accepted a trailing newline');
            } catch (InvalidEmbedProviderException) {
                self::addToAssertionCount(1);
            }
        }
    }
}
