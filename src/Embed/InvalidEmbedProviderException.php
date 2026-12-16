<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Embed;

use InvalidArgumentException;

/**
 * 1.20 (ME-EMBEDS): an `embeds.providers` entry that breaks the provider contract (see {@see EmbedProvider}).
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
final class InvalidEmbedProviderException extends InvalidArgumentException
{
}
