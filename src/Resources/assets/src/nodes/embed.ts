/**
 * 1.20 (ME-EMBEDS): the `embed` node — `::embed{provider=<name> id=<id>}` in Markdown, a sandboxed frame built from the
 * provider's template in the editor.
 *
 * Parsing happens in the leaf directive schema (`nodes/directives.ts`, {@link parseEmbedDirective}): with providers, a
 * valid directive becomes this node and any other `::embed` becomes plain text; without providers the directive stays
 * an inert leaf block (the editor is not embed-aware, nothing is lost). The node's own DOM form (copy / paste between
 * editors) carries provider and id only, checked again on the way in.
 */
import { $nodeSchema, $view } from '@milkdown/kit/utils';
import type { Ctx } from '@milkdown/kit/ctx';
import type { Node as PmNode, NodeType } from '@milkdown/kit/prose/model';
import { runtimeCtx, t, type Runtime } from '../runtime';
import { EMBED_SANDBOX, aspectClass, directiveSource, embedUrl, findProvider, isOwnOrigin, resolveEmbed, type EmbedProvider } from '../embed/providers';

/** The providers of an editor (none when the runtime slice is missing, e.g. a bare parser). */
export function embedsOf(ctx: Ctx): readonly EmbedProvider[] {
  try {
    return ctx.get(runtimeCtx.key).embeds;
  } catch {
    return [];
  }
}

type ParserLike = {
  schema: { nodes: Record<string, NodeType | undefined> };
  addNode: (type: NodeType, attrs?: Record<string, unknown>) => unknown;
  openNode: (type: NodeType, attrs?: Record<string, unknown>) => unknown;
  addText: (text: string) => unknown;
  closeNode: () => unknown;
};

/**
 * Handles an `::embed` leaf directive while parsing. Returns false when the editor has no providers (the caller keeps
 * the generic leaf block); otherwise adds the embed node, or a paragraph with the directive's source as plain text.
 *
 * @param ctx - The editor ctx
 * @param state - The parser state
 * @param label - The directive's `[…]` label
 * @param attributes - Its raw `{…}` attributes
 */
export function parseEmbedDirective(ctx: Ctx, state: ParserLike, label: string, attributes: Record<string, unknown> | null | undefined): boolean {
  const providers = embedsOf(ctx);
  if (providers.length === 0) return false;
  const ref = resolveEmbed(providers, attributes, label);
  if (ref) {
    state.addNode(state.schema.nodes.embed!, ref);
    return true;
  }
  state.openNode(state.schema.nodes.paragraph!);
  state.addText(directiveSource(label, attributes));
  state.closeNode();
  return true;
}

export const embedSchema = $nodeSchema('embed', (ctx) => ({
  group: 'block',
  atom: true,
  selectable: true,
  draggable: true,
  attrs: { provider: { default: '' }, id: { default: '' } },
  parseDOM: [
    {
      tag: 'div[data-embed-provider]',
      getAttrs: (dom) => {
        const el = dom as HTMLElement;
        return resolveEmbed(embedsOf(ctx), { provider: String(el.dataset.embedProvider), id: el.dataset.embedId ?? '' }) ?? false;
      },
    },
  ],
  // Provider and id only: a copied embed never carries a frame or a URL.
  toDOM: (node: PmNode) => ['div', { 'data-embed-provider': node.attrs.provider, 'data-embed-id': node.attrs.id }],
  parseMarkdown: {
    // `::embed` is a leaf directive: the leaf directive schema hands it over (parseEmbedDirective).
    match: () => false,
    runner: () => undefined,
  },
  toMarkdown: {
    match: (node) => node.type.name === 'embed',
    runner: (state, node) => {
      state.addNode('nowoEmbed', undefined, undefined, { provider: node.attrs.provider, id: node.attrs.id });
    },
  },
}));

/**
 * The DOM of an embed: an aspect-ratio box (a class per ratio, never an inline style) with a placeholder card and the
 * frame. The frame is lazy, sandboxed (`allow-scripts allow-same-origin allow-presentation`), sends no referrer and is
 * named by the provider's title; it only exists for a provider of the field and an id its pattern accepts.
 *
 * @param runtime - Messages and providers
 * @param provider - The `provider` attribute
 * @param id - The `id` attribute
 */
export function embedDom(runtime: Runtime, provider: string, id: string): HTMLElement {
  const known = findProvider(runtime.embeds, provider);
  const url = known ? embedUrl(known, id) : null;
  const dom = document.createElement('div');
  dom.className = `nowo-milkdown-embed${known ? ` nowo-milkdown-embed--${aspectClass(known)}` : ''}`;
  dom.contentEditable = 'false';
  dom.dataset.embedProvider = provider;
  dom.dataset.embedId = id;
  dom.setAttribute('role', 'group');
  const title = known?.title ?? provider;
  dom.setAttribute('aria-label', t(runtime, 'embed.region', { title }));
  const box = document.createElement('div');
  box.className = 'nowo-milkdown-embed__box';
  const card = document.createElement('div');
  card.className = 'nowo-milkdown-embed__placeholder';
  const name = document.createElement('strong');
  name.textContent = title;
  // A frame on the page's own origin could remove its sandbox (audit ZLN-M1): a link card instead.
  const own = url !== null && isOwnOrigin(url);
  let state: HTMLElement;
  if (url && own) {
    const link = document.createElement('a');
    link.href = url;
    link.rel = 'noopener noreferrer';
    link.target = '_blank';
    link.textContent = url;
    state = link;
  } else {
    state = document.createElement('span');
    state.textContent = url ? t(runtime, 'embed.loading', { title }) : `${provider} · ${id}`;
  }
  card.append(name, state);
  box.append(card);
  if (known && url && !own) {
    const frame = document.createElement('iframe');
    frame.className = 'nowo-milkdown-embed__frame';
    frame.setAttribute('sandbox', EMBED_SANDBOX);
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.setAttribute('loading', 'lazy');
    // Players go full screen; nothing else is delegated (no camera, autoplay, clipboard…).
    frame.setAttribute('allow', 'fullscreen');
    frame.title = known.title;
    frame.addEventListener('load', () => dom.classList.add('nowo-milkdown-embed--loaded'), { once: true });
    frame.src = url;
    box.append(frame);
  }
  dom.append(box);
  return dom;
}

export const embedView = $view(embedSchema.node, (ctx) => (node) => {
  const dom = embedDom(ctx.get(runtimeCtx.key), node.attrs.provider as string, node.attrs.id as string);
  return { dom, ignoreMutation: () => true };
});

export const embed = [embedSchema, embedView].flat();
