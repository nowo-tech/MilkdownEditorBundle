<?php

declare(strict_types=1);

namespace Nowo\MilkdownEditorBundle\Embed;

/**
 * 1.20 (ME-EMBEDS): a host port that serves the embed providers at runtime (for example from an instance setting in
 * the database). Alias it to a host service; without an alias the profile's `embeds.providers` are used.
 *
 * The bundle validates every entry it receives ({@see EmbedProviders::fromUntrusted()}): an invalid entry is dropped
 * (it never becomes embeddable), the others are kept. The port is asked on every form view, so a change applies on the
 * next request, also in a kept-alive worker.
 *
 * @author Héctor Franco Aceituno <hectorfranco@nowo.tech>
 */
interface EmbedProviderSourceInterface
{
    /**
     * The raw provider entries for an editor profile, or null to use the profile's configuration.
     *
     * @param string $profile The profile of the field (the default profile's name when the field sets none)
     *
     * @return array<mixed>|null Entries with name, match, id, template, aspect and title (checked by the bundle)
     */
    public function embedProviders(string $profile): ?array;
}
