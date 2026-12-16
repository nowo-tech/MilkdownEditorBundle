<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Embed;

/**
 * 1.20 (ME-EMBEDS): an embed directive that passed its provider's checks, with the frame URL built from the template.
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
final readonly class ResolvedEmbed
{
    /**
     * @param EmbedProvider $provider The provider the directive names
     * @param string $id The id (it matched the provider's `id` pattern)
     * @param string $url The https frame URL (the id URL-encoded into the template)
     */
    public function __construct(
        public EmbedProvider $provider,
        public string $id,
        public string $url,
    ) {
    }
}
