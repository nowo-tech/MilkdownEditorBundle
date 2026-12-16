/**
 * 1.20 (ME-EMBEDS): the embed providers of a field (the host's allowlist) and the checks of an embed.
 *
 * The Markdown form is the leaf directive `::embed{provider=<name> id=<id>}`: provider and id only, never a URL. An
 * embed is accepted only with exactly those two attributes, no label, a known provider and an id that matches the
 * provider's `id` pattern; the frame URL is always rebuilt from the provider's https template with the id passed
 * through `encodeURIComponent`. The PHP side (`Nowo\MilkdownEditorBundle\Embed\EmbedProviders`) applies the same rules.
 */

export const EMBED_DIRECTIVE = 'embed';

/** Aspect ratios the stylesheet has a class for (`nowo-milkdown-embed--16-9`). */
export const EMBED_ASPECTS = ['16/9', '4/3', '3/2', '1/1', '21/9', '9/16', '3/4'] as const;

/** At most this many providers, URL length read by `match`, id length. */
export const MAX_PROVIDERS = 20;
export const MAX_URL_LENGTH = 2048;
export const MAX_ID_LENGTH = 200;

/** The `sandbox` tokens of every embed frame (fixed: never configurable). */
export const EMBED_SANDBOX = 'allow-scripts allow-same-origin allow-presentation';

export type EmbedProvider = {
  name: string;
  /** The pasted URL pattern (captures the id). */
  match: RegExp;
  /** The whole-id pattern (anchored). */
  id: RegExp;
  template: string;
  aspect: (typeof EMBED_ASPECTS)[number];
  title: string;
};

export type EmbedRef = { provider: string; id: string };

const NAME = /^[a-z][a-z0-9-]{0,40}$/;
const TEMPLATE = /^https:\/\/[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?(?::\d{1,5})?\/[^\s"'<>\\^`{}|]*$/i;
const PATTERN = /^[\x20-\x7e]{1,300}$/;

const compile = (source: unknown, anchored: boolean): RegExp | null => {
  if (typeof source !== 'string' || !PATTERN.test(source) || source.includes('#')) return null;
  try {
    return new RegExp(anchored ? `^(?:${source})$` : source);
  } catch {
    return null;
  }
};

/**
 * One provider entry, or null when it breaks the contract (the server validated it already: this is a second check).
 *
 * @param value - `{name, match, id, template, aspect, title}`
 */
export function parseEmbedProvider(value: unknown): EmbedProvider | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const entry = value as Record<string, unknown>;
  const name = entry.name;
  const template = entry.template;
  const aspect = entry.aspect ?? '16/9';
  const title = entry.title ?? name;
  if (typeof name !== 'string' || !NAME.test(name)) return null;
  if (typeof entry.match !== 'string' || !entry.match.startsWith('^https://')) return null;
  const match = compile(entry.match, false);
  const id = compile(entry.id, true);
  if (!match || !id) return null;
  if (typeof template !== 'string' || template.length > 500 || !template.includes('{id}') || !TEMPLATE.test(template.split('{id}').join('id'))) return null;
  if (!(EMBED_ASPECTS as readonly unknown[]).includes(aspect)) return null;
  if (typeof title !== 'string' || title === '' || title.length > 120 || [...title].some((c) => c.charCodeAt(0) < 0x20 || c.charCodeAt(0) === 0x7f)) return null;
  return { name, match, id, template, aspect: aspect as EmbedProvider['aspect'], title };
}

/**
 * The providers of a field: valid entries only, names unique, at most {@link MAX_PROVIDERS}.
 *
 * @param value - The `embeds.providers` list (or `{providers: [...]}`)
 */
export function parseEmbedProviders(value: unknown): EmbedProvider[] {
  const list = Array.isArray(value) ? value : value && typeof value === 'object' ? (value as { providers?: unknown }).providers : null;
  const out: EmbedProvider[] = [];
  for (const entry of Array.isArray(list) ? list : []) {
    const provider = parseEmbedProvider(entry);
    if (provider && out.length < MAX_PROVIDERS && !out.some((p) => p.name === provider.name)) out.push(provider);
  }
  return out;
}

/** Whether a whole id matches the provider's `id` pattern. */
export const acceptsId = (provider: EmbedProvider, id: string): boolean => id !== '' && id.length <= MAX_ID_LENGTH && provider.id.test(id);

/**
 * The frame URL of an id: the template with the id URL-encoded (`encodeURIComponent`), only after the id passed its
 * pattern; null otherwise.
 */
export function embedUrl(provider: EmbedProvider, id: string): string | null {
  // encodeURIComponent escapes "/", "?", "#", "@" and ":": the id can never change the template's origin or path.
  return acceptsId(provider, id) ? provider.template.split('{id}').join(encodeURIComponent(id)) : null;
}

/** The provider named `name`, or undefined. */
export const findProvider = (providers: readonly EmbedProvider[], name: string): EmbedProvider | undefined => providers.find((p) => p.name === name);

/**
 * The embed of a pasted URL: the first provider whose `match` reads an accepted id, or null (the URL stays a link).
 */
export function matchEmbedUrl(providers: readonly EmbedProvider[], url: string): EmbedRef | null {
  if (url.length > MAX_URL_LENGTH) return null;
  for (const provider of providers) {
    const m = provider.match.exec(url);
    const id = m ? (m.groups?.id ?? m[1] ?? '') : '';
    if (m && acceptsId(provider, id)) return { provider: provider.name, id };
  }
  return null;
}

/**
 * The embed of a directive: exactly `provider` and `id`, no label, a known provider and an accepted id; null otherwise.
 *
 * @param providers - The field's providers
 * @param attributes - The `{…}` attributes
 * @param label - The `[…]` label (an embed has none)
 */
export function resolveEmbed(providers: readonly EmbedProvider[], attributes: unknown, label = ''): EmbedRef | null {
  if (label !== '' || !attributes || typeof attributes !== 'object') return null;
  const entries = Object.entries(attributes as Record<string, unknown>);
  const keys = entries.map(([k]) => k).sort();
  const { provider, id } = attributes as Record<string, unknown>;
  if (keys.join(',') !== 'id,provider' || typeof provider !== 'string' || typeof id !== 'string') return null;
  const known = findProvider(providers, provider);
  return known && embedUrl(known, id) !== null ? { provider, id } : null;
}

/** An attribute value as the dialect writes it: bare when it is a simple token, else quoted (`"` and `&` encoded). */
const attribute = (value: string): string =>
  /^[A-Za-z0-9_.~-]+$/.test(value) ? value : `"${value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/\n/g, '&#10;').replace(/\r/g, '&#13;')}"`;

/** The Markdown of an embed: `::embed{provider=<name> id=<id>}` (always `id=`, never the `#id` shorthand). */
export const serialiseEmbed = (ref: EmbedRef): string => `::${EMBED_DIRECTIVE}{provider=${attribute(ref.provider)} id=${attribute(ref.id)}}`;

/** The source of a refused directive, shown as plain text (`::embed[label]{key="value" …}`). */
export function directiveSource(label: string, attributes: Record<string, unknown> | null | undefined): string {
  const attrs = Object.entries(attributes ?? {})
    .filter(([, v]) => v !== null && v !== undefined)
    .map(([k, v]) => `${k}=${attribute(String(v))}`)
    .join(' ');
  return `::${EMBED_DIRECTIVE}${label ? `[${label}]` : ''}${attrs ? `{${attrs}}` : ''}`;
}

/** The class suffix of an aspect (`16-9`). */
export const aspectClass = (provider: EmbedProvider): string => provider.aspect.replace('/', '-');

/**
 * The providers of a widget: its `<script type="application/json" data-nowo-milkdown-embeds>` written by the form
 * theme, never the `data-nowo-milkdown-options` attribute an HTML sanitizer may let through (audit GX-L2). On a page
 * with a CSP nonce the element must carry that nonce.
 *
 * @param root - The widget root
 * @param nonce - The page's nonce ('' without one)
 */
export function readEmbedProviders(root: HTMLElement, nonce: string): EmbedProvider[] {
  for (const element of root.querySelectorAll<HTMLScriptElement>(':scope > script[type="application/json"][data-nowo-milkdown-embeds]')) {
    if ((element.nonce || element.getAttribute('nonce') || '') !== nonce) continue;
    try {
      return parseEmbedProviders(JSON.parse(String(element.textContent)));
    } catch {
      // Not JSON: not ours.
    }
  }
  return [];
}
