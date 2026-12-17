<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Tests\Unit\DependencyInjection;

use Nowo\MilkdownEditorBundle\DependencyInjection\Compiler\TwigPathsPass;
use Nowo\MilkdownEditorBundle\DependencyInjection\Configuration;
use Nowo\MilkdownEditorBundle\DependencyInjection\NowoMilkdownEditorExtension;
use Nowo\MilkdownEditorBundle\Form\MilkdownEditorType;
use Nowo\MilkdownEditorBundle\Markdown\HostSchemes;
use Nowo\MilkdownEditorBundle\Markdown\MilkdownMarkdownRenderer;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\AllowlistIconResolver;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\FilePreviewResolverInterface;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\HostFileResolverInterface;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\RenderContextProviderInterface;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\TablerCatalog;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\TemplateFilePreviewResolver;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\TemplateHostFileResolver;
use Nowo\MilkdownEditorBundle\Tests\Unit\Embed\EmbedProvidersTest;
use Nowo\MilkdownEditorBundle\Twig\MilkdownEditorTwig;
use PHPUnit\Framework\Attributes\Test;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Symfony\Component\DependencyInjection\Definition;
use Symfony\Component\DependencyInjection\Extension\Extension;
use Symfony\Component\DependencyInjection\Reference;

use function dirname;

final class ExtensionTest extends TestCase
{
    #[Test]
    public function loadExposesParametersAndConfiguresTheRenderer(): void
    {
        $container = new ContainerBuilder();
        $extension = new NowoMilkdownEditorExtension();
        $extension->load([['markdown' => ['icons' => ['bug'], 'icon_sprite_url' => '/s.svg', 'max_input_length' => 5000]]], $container);
        self::assertSame('nowo_milkdown_editor', $extension->getAlias());
        self::assertSame('default', $container->getParameter('nowo_milkdown_editor.default_profile'));
        self::assertSame(['bug'], $container->getDefinition(AllowlistIconResolver::class)->getArgument('$icons'));
        self::assertSame('/s.svg', $container->getDefinition(AllowlistIconResolver::class)->getArgument('$spriteUrl'));
        self::assertIsArray($container->getDefinition(MilkdownMarkdownRenderer::class)->getArgument('$options'));
        self::assertSame(5000, $container->getDefinition(MilkdownEditorType::class)->getArgument('$maxInputLength'));
        self::assertNull($container->getDefinition(AllowlistIconResolver::class)->getArgument('$catalog'));
        self::assertTrue($container->hasDefinition(TablerCatalog::class));

        // 1.7: markdown.icon_catalog gives the resolver the bundled catalog.
        $catalog = new ContainerBuilder();
        $extension->load([['markdown' => ['icon_catalog' => true]]], $catalog);
        $reference = $catalog->getDefinition(AllowlistIconResolver::class)->getArgument('$catalog');
        self::assertInstanceOf(Reference::class, $reference);
        self::assertSame(TablerCatalog::class, (string) $reference);
    }

    #[Test]
    public function prependRegistersAssetsAndFormThemeOnlyWhenTheExtensionsExist(): void
    {
        $empty = new ContainerBuilder();
        (new NowoMilkdownEditorExtension())->prepend($empty);
        self::assertSame([], $empty->getExtensionConfig('framework'));

        $container = new ContainerBuilder();
        foreach (['framework', 'twig'] as $alias) {
            $container->registerExtension(new class($alias) extends Extension {
                public function __construct(private readonly string $alias)
                {
                }

                public function load(array $configs, ContainerBuilder $container): void
                {
                }

                public function getAlias(): string
                {
                    return $this->alias;
                }
            });
        }
        (new NowoMilkdownEditorExtension())->prepend($container);
        /** @var array{assets: array{packages: array{nowo_milkdown_editor: array{base_path: string}}}} $framework */
        $framework = $container->getExtensionConfig('framework')[0];
        self::assertSame('/bundles/nowomilkdowneditor', $framework['assets']['packages']['nowo_milkdown_editor']['base_path']);
        self::assertSame([NowoMilkdownEditorExtension::FORM_THEME], $container->getExtensionConfig('twig')[0]['form_themes']);
    }

    #[Test]
    public function twigPathsPassFollowsTheLoaderAliasesAndOverrides(): void
    {
        $pass = new TwigPathsPass();

        $none = new ContainerBuilder();
        $pass->process($none);
        self::assertFalse($none->hasDefinition('twig.loader.native_filesystem'));

        $aliased = new ContainerBuilder();
        $aliased->setDefinition('loader', new Definition());
        $aliased->setAlias('middle', 'loader');
        $aliased->setAlias('twig.loader.native', 'middle');
        $aliased->setParameter('kernel.project_dir', dirname(__DIR__, 2) . '/Integration/Fixtures/project');
        $pass->process($aliased);
        $calls = $aliased->getDefinition('loader')->getMethodCalls();
        self::assertSame(['prependPath', 'addPath', 'addPath'], array_column($calls, 0));

        $dangling = new ContainerBuilder();
        $dangling->setAlias('twig.loader.native', 'missing');
        $pass->process($dangling);
        self::assertFalse($dangling->hasDefinition('missing'));

        $plain = new ContainerBuilder();
        $plain->setDefinition('twig.loader.native_filesystem', new Definition());
        $pass->process($plain);
        self::assertCount(2, $plain->getDefinition('twig.loader.native_filesystem')->getMethodCalls());
    }

    /** 1.9: the configuration reaches the shared HostSchemes and the form type, and hosts can replace the resolvers. */
    #[Test]
    public function hostFilesAreWired(): void
    {
        $container = new ContainerBuilder();
        (new NowoMilkdownEditorExtension())->load([['markdown' => ['host_schemes' => ['app-file' => ['file' => '/f/{id}']], 'host_image_origins' => ['https://cdn.example'], 'file_preview_sandbox' => ['allow-downloads', 'allow-popups']]]], $container);
        $schemes = $container->getDefinition(HostSchemes::class);
        self::assertSame(['app-file' => ['file' => '/f/{id}', 'image' => null, 'preview' => null]], $schemes->getArgument('$schemes'));
        self::assertSame(['https://cdn.example'], $schemes->getArgument('$imageOrigins'));
        self::assertSame([], $schemes->getArgument('$urlPatterns'));
        self::assertSame([], $schemes->getArgument('$urlHosts'));
        self::assertSame('allow-downloads allow-popups', $container->getDefinition(MilkdownEditorTwig::class)->getArgument('$previewSandbox'));
        self::assertSame(500, $container->getDefinition(MilkdownEditorTwig::class)->getArgument('$maxPreviews'));
        self::assertSame(TemplateHostFileResolver::class, (string) $container->getAlias(HostFileResolverInterface::class));
        self::assertSame(TemplateFilePreviewResolver::class, (string) $container->getAlias(FilePreviewResolverInterface::class));
    }

    /** 1.13: the URL patterns reach HostSchemes; the renderer takes the host's render context provider when there is one. */
    #[Test]
    public function hostUrlPatternsAndTheRenderContextAreWired(): void
    {
        $container = new ContainerBuilder();
        $patterns  = [['pattern' => '^/files/(?<id>[0-9a-f-]{36})/original$', 'scheme' => 'app-file', 'url' => 'written']];
        (new NowoMilkdownEditorExtension())->load([['markdown' => ['host_schemes' => ['app-file' => ['file' => '/f/{id}']], 'host_url_patterns' => $patterns]]], $container);
        self::assertSame($patterns, $container->getDefinition(HostSchemes::class)->getArgument('$urlPatterns'));
        $context = $container->getDefinition(MilkdownMarkdownRenderer::class)->getArgument('$renderContext');
        self::assertInstanceOf(Reference::class, $context);
        self::assertSame(RenderContextProviderInterface::class, (string) $context);
        self::assertSame(ContainerInterface::NULL_ON_INVALID_REFERENCE, $context->getInvalidBehavior());
    }

    /** 1.14: literal hosts are lower-cased and validated at compile time; env placeholders are left to HostSchemes. */
    #[Test]
    public function hostUrlHostsKeepEnvPlaceholdersAndCheckLiterals(): void
    {
        $container   = new ContainerBuilder();
        $placeholder = $container->getParameterBag()->get('env(key:host:url:DEFAULT_URI)');
        self::assertIsString($placeholder);
        (new NowoMilkdownEditorExtension())->load([['markdown' => ['host_url_hosts' => ['Beacon.Example:8443', $placeholder]]]], $container);
        self::assertSame(['beacon.example:8443', $placeholder], $container->getDefinition(HostSchemes::class)->getArgument('$urlHosts'));
        $markdown = $container->getParameter('nowo_milkdown_editor.markdown');
        self::assertIsArray($markdown);
        self::assertSame(['beacon.example:8443', $placeholder], $markdown['host_url_hosts'] ?? null);

        foreach (['https://beacon.example/x', '', 8443, ['beacon.example']] as $invalid) {
            try {
                (new NowoMilkdownEditorExtension())->load([['markdown' => ['host_url_hosts' => [$invalid]]]], new ContainerBuilder());
                self::fail('Accepted ' . json_encode($invalid));
            } catch (InvalidConfigurationException $e) {
                self::assertStringContainsString('host_url_hosts accepts host names with an optional port', $e->getMessage());
            }
        }

    }

    /**
     * 1.21: an `embeds.own_origins` entry may be an env placeholder: the container compiles with it (the profiles
     * parameter keeps it for the registry); a literal entry is still validated at compile time.
     */
    #[Test]
    public function ownOriginsKeepEnvPlaceholdersAndCheckLiterals(): void
    {
        $container   = new ContainerBuilder();
        $placeholder = $container->getParameterBag()->get('env(APP_ORIGIN)');
        self::assertIsString($placeholder);
        $extension = new NowoMilkdownEditorExtension();
        $extension->load([['profiles' => ['default' => ['embeds' => ['own_origins' => ['HTTPS://App.Example.com/', $placeholder], 'providers' => [EmbedProvidersTest::YOUTUBE]]]]]], $container);
        /** @var array{default: array{embeds: array{own_origins: list<string>}}} $profiles */
        $profiles = $container->getParameter('nowo_milkdown_editor.profiles');
        self::assertSame(['https://app.example.com', $placeholder], $profiles['default']['embeds']['own_origins']);
        self::assertSame(['providers' => [], 'own_origins' => []], Configuration::embeds([]));

        try {
            $extension->load([['profiles' => ['default' => ['embeds' => ['own_origins' => ['https://app.example.com/path']]]]]], new ContainerBuilder());
            self::fail('Accepted a path');
        } catch (InvalidConfigurationException $e) {
            self::assertStringContainsString('Invalid embeds.own_origins entry "https://app.example.com/path"', $e->getMessage());
        }
    }
}
