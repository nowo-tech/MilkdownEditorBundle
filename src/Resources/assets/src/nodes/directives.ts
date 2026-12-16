/**
 * Directive nodes of the FR-075 dialect: containers (callout, details, align and unknown names kept as is),
 * leaf directives (embedded host blocks such as `::beacon{type=issue …}`; 1.20: `::embed`, see `embed.ts`) and text
 * directives (`:mark[…]`).
 */
import { $markSchema, $nodeSchema, $view } from '@milkdown/kit/utils';
import type { Mark, Node as PmNode } from '@milkdown/kit/prose/model';
import type { EditorView } from '@milkdown/kit/prose/view';
import {
  ALIGNMENTS,
  CALLOUT_TYPES,
  alignment,
  calloutIcon,
  calloutType,
  cleanAttributes,
  decodeAttributes,
  encodeAttributes,
  isDirectiveName,
  blockBackground,
  markColor,
  textColor,
} from '../dialect/directives';
import type { MdNode } from '../dialect/remark-dialect';
import { iconSvg, pickerAvailable, runtimeCtx, t, type Runtime } from '../runtime';
import { glyph } from '../ui/icons';
import { catalogEntries, lazyIcons } from '../icons/open';
import { fileCard } from '../dialect/file-card';
import { onEditableChange } from '../plugins/editable';
import { EMBED_DIRECTIVE } from '../embed/providers';
import { embed, parseEmbedDirective } from './embed';

const nameOf = (node: MdNode): string => (typeof node.name === 'string' && isDirectiveName(node.name) ? node.name : 'div');
const isLabel = (node: MdNode | undefined): boolean => node?.type === 'paragraph' && node.data?.directiveLabel === true;
const textOf = (node: MdNode): string =>
  typeof node.value === 'string' ? node.value : (node.children ?? []).map(textOf).join('');

export const containerDirectiveSchema = $nodeSchema('containerDirective', () => ({
  group: 'block',
  content: 'block+',
  defining: true,
  attrs: { name: { default: 'callout' }, label: { default: '' }, attributes: { default: '{}' } },
  parseDOM: [
    {
      tag: 'div[data-directive]',
      getAttrs: (dom) => {
        const el = dom as HTMLElement;
        const name = el.dataset.directive ?? '';
        return isDirectiveName(name) ? { name, label: '', attributes: encodeAttributes(decodeAttributes(el.dataset.attributes)) } : false;
      },
    },
  ],
  toDOM: (node: PmNode) => ['div', { 'data-directive': node.attrs.name, 'data-attributes': node.attrs.attributes }, 0],
  parseMarkdown: {
    match: ({ type }) => type === 'containerDirective',
    runner: (state, node, type) => {
      const children = [...(node.children ?? [])] as MdNode[];
      const label = isLabel(children[0]) ? textOf(children.shift()!) : '';
      if (children.length === 0) children.push({ type: 'paragraph', children: [] });
      state
        .openNode(type, { name: nameOf(node as MdNode), label, attributes: encodeAttributes(cleanAttributes(node.attributes)) })
        .next(children as never)
        .closeNode();
    },
  },
  toMarkdown: {
    match: (node) => node.type.name === 'containerDirective',
    runner: (state, node) => {
      state.openNode('containerDirective', undefined, { name: node.attrs.name, attributes: decodeAttributes(node.attrs.attributes) });
      if (node.attrs.label) state.addNode('paragraph', [{ type: 'text', value: node.attrs.label }], undefined, { data: { directiveLabel: true } });
      state.next(node.content).closeNode();
    },
  },
}));

export const leafDirectiveSchema = $nodeSchema('leafDirective', (ctx) => ({
  group: 'block',
  atom: true,
  selectable: true,
  attrs: { name: { default: 'block' }, label: { default: '' }, attributes: { default: '{}' } },
  parseDOM: [
    {
      tag: 'div[data-leaf-directive]',
      getAttrs: (dom) => {
        const el = dom as HTMLElement;
        const name = el.dataset.leafDirective ?? '';
        return isDirectiveName(name) ? { name, label: '', attributes: encodeAttributes(decodeAttributes(el.dataset.attributes)) } : false;
      },
    },
  ],
  toDOM: (node: PmNode) => ['div', { 'data-leaf-directive': node.attrs.name, 'data-attributes': node.attrs.attributes }],
  parseMarkdown: {
    match: ({ type }) => type === 'leafDirective',
    runner: (state, node, type) => {
      // 1.20 (ME-EMBEDS): `::embed` becomes the embed node (or plain text) when the field has providers.
      const md = node as MdNode;
      if (md.name === EMBED_DIRECTIVE && parseEmbedDirective(ctx, state, textOf(md), md.attributes)) return;
      state.addNode(type, {
        name: nameOf(node as MdNode),
        label: textOf(node as MdNode),
        attributes: encodeAttributes(cleanAttributes(node.attributes)),
      });
    },
  },
  toMarkdown: {
    match: (node) => node.type.name === 'leafDirective',
    runner: (state, node) => {
      state.addNode('leafDirective', node.attrs.label ? [{ type: 'text', value: node.attrs.label }] : [], undefined, {
        name: node.attrs.name,
        attributes: decodeAttributes(node.attrs.attributes),
      });
    },
  },
}));

export const textDirectiveSchema = $markSchema('textDirective', () => ({
  attrs: { name: { default: 'mark' }, attributes: { default: '{}' } },
  inclusive: false,
  parseDOM: [
    {
      tag: 'mark[data-directive]',
      getAttrs: (dom) => {
        const el = dom as HTMLElement;
        const name = el.dataset.directive ?? '';
        return isDirectiveName(name) ? { name, attributes: encodeAttributes(decodeAttributes(el.dataset.attributes)) } : false;
      },
    },
  ],
  toDOM: (mark: Mark) => {
    const attributes = decodeAttributes(mark.attrs.attributes);
    const color = mark.attrs.name === 'mark' ? markColor(attributes) : 'none';
    const text = mark.attrs.name === 'mark' ? textColor(attributes) : null;
    return [
      'mark',
      {
        'data-directive': mark.attrs.name,
        'data-attributes': mark.attrs.attributes,
        class: `nowo-milkdown-mark nowo-milkdown-mark--${color}${text ? ` nowo-milkdown-color--${text}` : ''}`,
      },
    ];
  },
  parseMarkdown: {
    match: (node) => node.type === 'textDirective',
    runner: (state, node, markType) => {
      state.openMark(markType, { name: nameOf(node as MdNode), attributes: encodeAttributes(cleanAttributes(node.attributes)) });
      state.next(node.children);
      state.closeMark(markType);
    },
  },
  toMarkdown: {
    match: (mark) => mark.type.name === 'textDirective',
    runner: (state, mark) => {
      state.withMark(mark, 'textDirective', undefined, { name: mark.attrs.name, attributes: decodeAttributes(mark.attrs.attributes) });
    },
  },
}));

/** A labelled `<select>` (callout type, alignment) for the container header. */
function select(label: string, values: readonly string[], current: string, text: (v: string) => string, onChange: (v: string) => void): HTMLLabelElement {
  const wrap = document.createElement('label');
  wrap.className = 'nowo-milkdown-directive__field';
  const caption = document.createElement('span');
  caption.textContent = label;
  const el = document.createElement('select');
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text(value);
    option.selected = value === current;
    el.append(option);
  }
  el.addEventListener('change', () => onChange(el.value));
  wrap.append(caption, el);
  return wrap;
}

function setAttribute(view: EditorView, getPos: () => number | undefined, key: string, value: string | null): void {
  const pos = getPos();
  if (pos === undefined || pos >= view.state.doc.content.size) return;
  const node = view.state.doc.nodeAt(pos);
  if (!node) return;
  const attributes = { ...decodeAttributes(node.attrs.attributes), [key]: value ?? '' };
  if (value === null) delete attributes[key];
  view.dispatch(view.state.tr.setNodeMarkup(pos, undefined, { ...node.attrs, attributes: encodeAttributes(attributes) }));
}

/**
 * The callout's icon button (1.7): shows the icon (a Tabler icon or an emoji, decorative) and opens the picker with
 * *Icons* / *Emoji* tabs and *No icon*; the choice is stored as `icon="…"` (removed for *No icon*).
 */
export function calloutIconButton(runtime: Runtime, attributes: Record<string, string>, view: EditorView, getPos: () => number | undefined): HTMLButtonElement {
  const icon = calloutIcon(attributes);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nowo-milkdown-directive__icon';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', icon ? t(runtime, 'directive.callout_icon', { name: icon.kind === 'tabler' ? icon.name : icon.value }) : t(runtime, 'directive.callout_icon_none'));
  button.disabled = !view.editable;
  let art: Element | null;
  if (icon?.kind === 'emoji') {
    art = document.createElement('span');
    art.className = 'nowo-milkdown-directive__emoji';
    art.textContent = icon.value;
  } else if (icon) {
    const name = icon.name;
    const asName = (): HTMLSpanElement => {
      const span = document.createElement('span');
      span.className = 'nowo-milkdown-directive__icon-name';
      span.setAttribute('aria-hidden', 'true');
      span.textContent = name;
      return span;
    };
    art = iconSvg(runtime, name) ?? asName();
    // A catalog name (not the host's allowlist) is checked against the catalog, as inline icons are (audit DY-I4).
    if (art instanceof SVGElement && (!runtime.icons.has(name) || !runtime.spriteUrl)) {
      const svg = art;
      const fallback = (): void => svg.replaceWith(asName());
      void lazyIcons
        .catalog()
        .then((m) => {
          if (!m.hasIcon(name)) fallback();
        })
        .catch(fallback);
    }
  } else {
    art = glyph('mood-plus');
  }
  art?.setAttribute('aria-hidden', 'true');
  if (art) button.append(art);
  button.addEventListener('click', () => {
    if (!view.editable) return;
    const rect = button.getBoundingClientRect();
    const host = (view.dom.closest('.nowo-milkdown') as HTMLElement | null) ?? document.body;
    const refocus = (): void => {
      const pos = getPos();
      const dom = pos === undefined ? null : (view.nodeDOM(pos) as HTMLElement | null);
      (dom?.querySelector<HTMLButtonElement>('.nowo-milkdown-directive__icon') ?? button).focus();
    };
    void lazyIcons.picker().then(({ open }) =>
      open({
        host,
        runtime,
        x: rect.left,
        y: rect.bottom + 4,
        current: attributes.icon ?? null,
        emoji: true,
        icons: pickerAvailable(runtime),
        allowNone: true,
        entries: () => catalogEntries(runtime),
        onPick: (value) => {
          setAttribute(view, getPos, 'icon', value);
          refocus();
        },
        onClose: (restore) => {
          if (restore) refocus();
        },
      }),
    );
  });
  return button;
}

/** Header controls of a container: type of a callout, summary of a details block, alignment. */
export function buildHeader(runtime: Runtime, node: PmNode, view: EditorView, getPos: () => number | undefined): HTMLElement {
  const header = document.createElement('div');
  header.className = 'nowo-milkdown-directive__header';
  header.contentEditable = 'false';
  const attributes = decodeAttributes(node.attrs.attributes);
  const name = node.attrs.name as string;
  if (name === 'callout') {
    header.append(
      calloutIconButton(runtime, attributes, view, getPos),
      select(t(runtime, 'directive.callout_type'), CALLOUT_TYPES, calloutType(attributes), (v) => t(runtime, `directive.callout.${v}`), (v) =>
        setAttribute(view, getPos, 'type', v),
      ),
    );
  } else if (name === 'details') {
    const wrap = document.createElement('label');
    wrap.className = 'nowo-milkdown-directive__field';
    const caption = document.createElement('span');
    caption.textContent = t(runtime, 'directive.summary');
    const input = document.createElement('input');
    input.type = 'text';
    input.value = attributes.summary ?? '';
    input.addEventListener('change', () => setAttribute(view, getPos, 'summary', input.value));
    wrap.append(caption, input);
    header.append(wrap);
  } else if (name === 'align') {
    header.append(select(t(runtime, 'directive.align'), ALIGNMENTS, alignment(attributes), (v) => t(runtime, `directive.align.${v}`), (v) => setAttribute(view, getPos, 'align', v)));
  } else {
    header.textContent = name;
  }
  return header;
}

/**
 * 1.17 (Wiki UX review item 7): read-only, a container has no header controls and looks like the server render
 * (`DialectRenderer`). A callout gets the `.nowo-md-callout` classes and, with an icon, the decorative icon before
 * `.nowo-md-callout__body`; a details block shows its summary as text; the other names show nothing.
 */
export function readOnlyChrome(runtime: Runtime, node: PmNode, dom: HTMLElement, contentDOM: HTMLElement): HTMLElement | null {
  const attributes = decodeAttributes(node.attrs.attributes);
  const name = node.attrs.name as string;
  if (name === 'details') {
    dom.classList.add('nowo-md-details');
    const summary = document.createElement('div');
    summary.className = 'nowo-milkdown-directive__summary';
    summary.contentEditable = 'false';
    summary.textContent = attributes.summary ?? (node.attrs.label || '…');
    return summary;
  }
  if (name !== 'callout') return null;
  dom.classList.add('nowo-md-callout', `nowo-md-callout--${calloutType(attributes)}`);
  const icon = calloutIcon(attributes);
  let art: Element | null = null;
  if (icon?.kind === 'emoji') {
    art = document.createElement('span');
    art.className = 'nowo-md-callout__icon nowo-md-callout__emoji';
    art.setAttribute('data-emoji', icon.value);
  } else if (icon) {
    const svg = iconSvg(runtime, icon.name);
    if (svg) {
      svg.setAttribute('class', 'nowo-md-icon nowo-md-callout__icon');
      art = svg;
      if (!runtime.icons.has(icon.name) || !runtime.spriteUrl) {
        const drop = (): void => {
          svg.remove();
          dom.classList.remove('nowo-md-callout--icon');
          contentDOM.classList.remove('nowo-md-callout__body');
        };
        void lazyIcons
          .catalog()
          .then((m) => {
            if (!m.hasIcon(icon.name)) drop();
          })
          .catch(drop);
      }
    }
  }
  if (!art) return null;
  art.setAttribute('aria-hidden', 'true');
  art.setAttribute('contenteditable', 'false');
  dom.classList.add('nowo-md-callout--icon');
  contentDOM.classList.add('nowo-md-callout__body');
  return art as HTMLElement;
}

export const containerDirectiveView = $view(containerDirectiveSchema.node, (ctx) => (initial, view, getPos) => {
  const runtime = ctx.get(runtimeCtx.key);
  const dom = document.createElement('div');
  const contentDOM = document.createElement('div');
  let current = initial;
  let header: HTMLElement | null = null;
  const paint = (node: PmNode): void => {
    const attributes = decodeAttributes(node.attrs.attributes);
    const name = node.attrs.name as string;
    const text = name === 'align' ? textColor(attributes) : null;
    const bg = name === 'align' ? blockBackground(attributes) : null;
    dom.className = `nowo-milkdown-directive nowo-milkdown-directive--${name}${text ? ` nowo-milkdown-color--${text}` : ''}${bg ? ` nowo-milkdown-bg--${bg}` : ''}`;
    contentDOM.className = 'nowo-milkdown-directive__content';
    dom.dataset.directive = name;
    if (name === 'callout') {
      dom.dataset.type = calloutType(attributes);
      dom.setAttribute('role', 'note');
      dom.setAttribute('aria-label', t(runtime, `directive.callout.${calloutType(attributes)}`));
    } else if (name === 'align') {
      dom.dataset.align = alignment(attributes);
    }
    const next = view.editable ? buildHeader(runtime, node, view, getPos) : readOnlyChrome(runtime, node, dom, contentDOM);
    if (header) header.remove();
    header = next;
    if (header) dom.insertBefore(header, contentDOM);
  };
  dom.append(contentDOM);
  paint(initial);
  const stop = onEditableChange(view, () => paint(current));
  return {
    dom,
    contentDOM,
    update: (node: PmNode) => {
      if (node.type.name !== 'containerDirective' || node.attrs.name !== initial.attrs.name) return false;
      current = node;
      paint(node);
      return true;
    },
    stopEvent: (event: Event) => header?.contains(event.target as Node) ?? false,
    ignoreMutation: (mutation: { target: Node }) => !contentDOM.contains(mutation.target),
    destroy: stop,
  };
});

export const leafDirectiveView = $view(leafDirectiveSchema.node, (ctx) => (node) => {
  const runtime = ctx.get(runtimeCtx.key);
  // 1.8 (ME-3): `::file[name]{href size type}` is a file card; 1.9 (ME-6): in its view (link, icon, card, preview).
  if (node.attrs.name === 'file') {
    const card = fileCard(node.attrs.label as string, decodeAttributes(node.attrs.attributes), {
      hostSchemes: runtime.hostSchemes,
      previewSandbox: runtime.previewSandbox,
      previewWrittenUrls: runtime.previewWrittenUrls,
      previewTypes: runtime.previewTypes,
      label: (key) => t(runtime, `file.${key}`),
      // At most `max_references` distinct files per editor, like the renderer (audit GX-L1).
      allowPreview: (href) => {
        if (!runtime.previewFiles.has(href) && runtime.previewFiles.size >= runtime.maxPreviews) return false;
        runtime.previewFiles.add(href);
        return true;
      },
    });
    card.contentEditable = 'false';
    card.dataset.leafDirective = 'file';
    return { dom: card, ignoreMutation: () => true, stopEvent: (event: Event) => event.type === 'click' && (event.target as Element).closest?.('a') !== null };
  }
  const dom = document.createElement('div');
  dom.className = 'nowo-milkdown-leaf';
  dom.contentEditable = 'false';
  dom.dataset.leafDirective = node.attrs.name;
  dom.setAttribute('role', 'group');
  dom.setAttribute('aria-label', t(runtime, 'directive.block'));
  const attributes = decodeAttributes(node.attrs.attributes);
  const name = document.createElement('strong');
  name.textContent = node.attrs.name;
  const detail = document.createElement('span');
  detail.textContent = [node.attrs.label, ...Object.entries(attributes).map(([k, v]) => `${k}=${v}`)].filter(Boolean).join(' · ');
  dom.append(name, detail);
  return { dom, ignoreMutation: () => true };
});

export const directives = [
  containerDirectiveSchema,
  containerDirectiveView,
  leafDirectiveSchema,
  leafDirectiveView,
  textDirectiveSchema,
  // 1.20 (ME-EMBEDS)
  embed,
].flat();
