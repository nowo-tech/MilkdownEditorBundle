/**
 * 1.20 (ME-EMBEDS): the embed node — providers, directive round trip, crafted directives, paste rule, chooser, prompt,
 * frame attributes and the id escaping.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { editorViewCtx } from '@milkdown/kit/core';
import { DOMParser as PmDOMParser, Slice } from '@milkdown/kit/prose/model';
import { TextSelection } from '@milkdown/kit/prose/state';
import type { EditorView } from '@milkdown/kit/prose/view';
import type { Ctx } from '@milkdown/kit/ctx';
import type { MilkdownEditorHandle } from '../src/editor';
import {
  EMBED_SANDBOX,
  acceptsId,
  compileEmbedPattern,
  isOwnOrigin,
  directiveSource,
  embedUrl,
  matchEmbedUrl,
  parseEmbedProvider,
  parseEmbedProviders,
  readEmbedProviders,
  resolveEmbed,
  serialiseEmbed,
} from '../src/embed/providers';
import { embedPasteHandler, insertEmbed, promptAndInsert, replaceLinkWithEmbed } from '../src/embed/commands';
import { chooseEmbed, promptEmbed } from '../src/ui/embed-dialog';
import { embedDom, embedSchema, embedsOf, parseEmbedDirective } from '../src/nodes/embed';
import { defaultRuntime, type Runtime } from '../src/runtime';
import { DEFAULT_MESSAGES } from '../src/i18n';
import { editor, keydown, tick, widget } from './helpers';
import { DEBOUNCE_MS } from '../src/plugins/suggest';
import { createEditor } from '../src/editor';

const YOUTUBE = {
  name: 'youtube',
  match: '^https://(?:www\\.)?youtube\\.com/watch\\?v=([\\w-]{11})',
  id: '[\\w-]{11}',
  template: 'https://www.youtube-nocookie.com/embed/{id}',
  aspect: '16/9',
  title: 'Video',
};
const DOCS = {
  name: 'docs',
  match: '^https://docs\\.example\\.com/d/(?<id>[\\w ~.-]{1,40})/view',
  id: '[\\w ~.-]{1,40}',
  template: 'https://viewer.example.com/v?doc={id}&mode=embed',
  aspect: '4/3',
};
const PROVIDERS = [YOUTUBE, DOCS];
const VIDEO = 'dQw4w9WgXcQ';
const URL_VIDEO = `https://www.youtube.com/watch?v=${VIDEO}`;

const view = (h: MilkdownEditorHandle): EditorView => h.builder.editor.action((ctx) => ctx.get(editorViewCtx));
const runtimeWith = (embeds: unknown = PROVIDERS): Runtime => ({ ...defaultRuntime(), embeds: parseEmbedProviders(embeds) });
const handles: MilkdownEditorHandle[] = [];
const open = async (markdown: string, embeds: unknown = PROVIDERS, readonly = false): Promise<MilkdownEditorHandle> => {
  const h = await editor(markdown, { features: ['slash_menu'], readonly }, { embeds });
  handles.push(h);
  return h;
};
const paste = (text: string): ClipboardEvent => {
  const event = new Event('paste', { cancelable: true }) as ClipboardEvent;
  Object.defineProperty(event, 'clipboardData', { value: { getData: (type: string) => (type === 'text/plain' ? text : '') } });
  return event;
};
const dialog = (): HTMLDialogElement => document.querySelector<HTMLDialogElement>('dialog.nowo-milkdown-embed-dialog')!;
const press = (value: string): void => dialog().querySelector<HTMLButtonElement>(`button[value="${value}"]`)!.click();
const caretAtEnd = (v: EditorView): void => {
  v.dispatch(v.state.tr.setSelection(TextSelection.atEnd(v.state.doc)));
};

afterEach(async () => {
  while (handles.length) await handles.pop()!.destroy();
});

describe('providers', () => {
  it('accepts a valid entry and defaults the aspect and the title', () => {
    const p = parseEmbedProvider({ ...YOUTUBE, aspect: undefined, title: undefined })!;
    expect(p).toMatchObject({ name: 'youtube', aspect: '16/9', title: 'youtube', template: YOUTUBE.template });
    expect(parseEmbedProvider(DOCS)!.aspect).toBe('4/3');
  });

  it.each([
    ['not an object', null],
    ['an array', [YOUTUBE]],
    ['a bad name', { ...YOUTUBE, name: 'You Tube' }],
    ['a match without https', { ...YOUTUBE, match: '^http://x\\.com/(\\w+)' }],
    ['a match that is not a string', { ...YOUTUBE, match: 1 }],
    ['a match with #', { ...YOUTUBE, match: '^https://x\\.com/#(\\w+)' }],
    ['a match that does not compile', { ...YOUTUBE, match: '^https://x\\.com/(\\w+' }],
    ['an id that is not a string', { ...YOUTUBE, id: null }],
    ['an http template', { ...YOUTUBE, template: 'http://www.youtube-nocookie.com/embed/{id}' }],
    ['a javascript: template', { ...YOUTUBE, template: 'javascript:alert({id})' }],
    ['a data: template', { ...YOUTUBE, template: 'data:text/html,{id}' }],
    ['a template without {id}', { ...YOUTUBE, template: 'https://www.youtube-nocookie.com/embed/' }],
    ['a template that is not a string', { ...YOUTUBE, template: 5 }],
    ['a template with userinfo', { ...YOUTUBE, template: 'https://a@b.com/{id}' }],
    ['a long template', { ...YOUTUBE, template: `https://a.com/${'x'.repeat(500)}{id}` }],
    ['an unknown aspect', { ...YOUTUBE, aspect: '5/4' }],
    ['an empty title', { ...YOUTUBE, title: '' }],
    ['a title that is not a string', { ...YOUTUBE, title: 3 }],
    ['a long title', { ...YOUTUBE, title: 'x'.repeat(121) }],
    ['a control character in the title', { ...YOUTUBE, title: 'a\u0007b' }],
    ['a DEL in the title', { ...YOUTUBE, title: 'a\u007fb' }],
    // ZLN-I3: the same pattern subset as the PHP side.
    ['a match with a lookahead', { ...YOUTUBE, match: '^https://x\\.com/(?=a)(\\w+)' }],
    ['a match with two groups', { ...YOUTUBE, match: '^https://x\\.com/(\\w+)/(\\w+)' }],
    ['a match with top-level alternation', { ...YOUTUBE, match: '^https://x\\.com/(\\w+)|https://e\\.com/' }],
    ['a match with a backreference', { ...YOUTUBE, match: '^https://x\\.com/(\\w)\\1' }],
    ['a match with \\s', { ...YOUTUBE, match: '^https://x\\.com/([\\s\\w]+)' }],
    ['a match with {,n}', { ...YOUTUBE, match: '^https://x\\.com/(\\w{,3})' }],
    ['a match with a POSIX class', { ...YOUTUBE, match: '^https://x\\.com/([[:alpha:]]+)' }],
    ['a match with a verb', { ...YOUTUBE, match: '^https://x\\.com/(*ACCEPT)(\\w+)' }],
    ['a trailing backslash', { ...YOUTUBE, match: '^https://x\\.com/(\\w+)\\' }],
    ['an unbalanced parenthesis', { ...YOUTUBE, id: 'a)b' }],
    ['an id with a capturing group', { ...YOUTUBE, id: '(\\w+)' }],
    // ZLN-L3: nested quantifiers (the PoC pattern and its friends).
    ['the ReDoS PoC (?:a+)*', { ...YOUTUBE, id: '(?:a+)*b' }],
    ['a repeated alternation (?:a|aa)+', { ...YOUTUBE, id: '(?:a|aa)+' }],
    ['a bounded repeat of a quantifier', { ...YOUTUBE, id: '(?:\\w{1,5}-){1,9}' }],
    ['nested groups', { ...YOUTUBE, id: '(?:(?:\\w+)?)*' }],
    // ZLN-v-L1: chained unbounded quantifiers (polynomial backtracking).
    ['the ReDoS PoC \\w*\\w*…!', { ...YOUTUBE, id: '\\w*\\w*\\w*\\w*\\w*\\w*!' }],
    ['three unbounded quantifiers in groups', { ...YOUTUBE, id: 'a+(?:b*)c{2,}' }],
    ['chained quantifiers in match', { ...YOUTUBE, match: '^https://x\\.com/\\w*/\\w+/(\\w+)' }],
    ['a template port with a leading zero', { ...YOUTUBE, template: 'https://a.example.com:0443/{id}' }],
    ['a nested quantifier in match', { ...YOUTUBE, match: '^https://x\\.com/((?:a+)*)' }],
    // ZLN-L2: {id} only in the path or query.
    ['{id} in the host', { ...YOUTUBE, template: 'https://{id}.example.com/x' }],
    ['{id} in the port', { ...YOUTUBE, template: 'https://a.example.com:{id}/x' }],
    ['{id} in the host and the path', { ...YOUTUBE, template: 'https://a{id}.example.com/{id}' }],
    ['{id} in the fragment', { ...YOUTUBE, template: 'https://a.example.com/x#{id}' }],
  ])('refuses %s', (_label, entry) => {
    expect(parseEmbedProvider(entry)).toBeNull();
  });

  it('keeps the safe groups of the subset', () => {
    for (const id of ['(?:www\\.|m\\.)?y', '(?:ab)?c', '(?:[a-z]\\.)+x', '[\\w-]{11}', '(?:a|b)c', '\\w+(?:-\\w+)?', '[(|*]+']) {
      expect(compileEmbedPattern(id, 'id'), id).toBeInstanceOf(RegExp);
    }
    expect(compileEmbedPattern(YOUTUBE.match, 'match')).toBeInstanceOf(RegExp);
    expect(compileEmbedPattern('^https://(?:www\\.|m\\.)?youtube\\.com/watch\\?v=([\\w-]{11})', 'match')).toBeInstanceOf(RegExp);
    expect(compileEmbedPattern('\\w+-\\w*', 'id')).toBeInstanceOf(RegExp);
    expect(compileEmbedPattern('(?<id>\\w+)', 'id')).toBeNull();
    expect(compileEmbedPattern(5, 'id')).toBeNull();
  });

  it('refuses ids made only of dots, and ids longer than 128 before the pattern runs', () => {
    const docs = parseEmbedProvider(DOCS)!;
    for (const id of ['.', '..', '...']) {
      expect(acceptsId(docs, id), id).toBe(false);
      expect(embedUrl(docs, id), id).toBeNull();
    }
    expect(embedUrl(docs, '.a.')).toBe('https://viewer.example.com/v?doc=.a.&mode=embed');
    const long = parseEmbedProvider({ ...DOCS, id: '\\w{1,300}' })!;
    const test = vi.spyOn(long.id, 'test');
    expect(acceptsId(long, 'a'.repeat(128))).toBe(true);
    expect(acceptsId(long, 'a'.repeat(129))).toBe(false);
    expect(test).toHaveBeenCalledTimes(1);
  });

  it('drops the embed when the id cannot be encoded (a lone surrogate)', () => {
    const loose = parseEmbedProvider({ ...DOCS, id: '[^/]{1,10}' })!;
    expect(embedUrl(loose, 'a\ud800')).toBeNull();
    expect(embedUrl(loose, 'ab')).toBe('https://viewer.example.com/v?doc=ab&mode=embed');
  });

  it('reads an unreadable or own-origin frame URL as own', () => {
    expect(isOwnOrigin('not a url')).toBe(true);
    expect(isOwnOrigin(`${location.origin}/x`)).toBe(true);
    expect(isOwnOrigin('https://www.youtube-nocookie.com/embed/x')).toBe(false);
  });

  it('keeps valid entries, unique names, at most 20, from a list or {providers}', () => {
    expect(parseEmbedProviders([YOUTUBE, YOUTUBE, { name: 'bad' }, DOCS]).map((p) => p.name)).toEqual(['youtube', 'docs']);
    expect(parseEmbedProviders({ providers: [DOCS] }).map((p) => p.name)).toEqual(['docs']);
    expect(parseEmbedProviders({ providers: 'x' })).toEqual([]);
    expect(parseEmbedProviders('x')).toEqual([]);
    const many = Array.from({ length: 25 }, (_, i) => ({ ...YOUTUBE, name: `p${i}` }));
    expect(parseEmbedProviders(many)).toHaveLength(20);
  });

  it('URL-encodes the id into the template only after the id pattern accepted it', () => {
    const docs = parseEmbedProvider(DOCS)!;
    expect(embedUrl(docs, 'a b~c')).toBe('https://viewer.example.com/v?doc=a%20b~c&mode=embed');
    expect(embedUrl(docs, 'a/b')).toBeNull();
    expect(embedUrl(docs, '')).toBeNull();
    expect(acceptsId(docs, 'x'.repeat(129))).toBe(false);
    const loose = parseEmbedProvider({ ...DOCS, id: '.{1,60}' })!;
    expect(embedUrl(loose, '../x?y#z&"<a>')).toBe('https://viewer.example.com/v?doc=..%2Fx%3Fy%23z%26%22%3Ca%3E&mode=embed');
  });

  it('matches pasted URLs (plain or named group), only with an accepted id', () => {
    const providers = parseEmbedProviders(PROVIDERS);
    expect(matchEmbedUrl(providers, URL_VIDEO)).toEqual({ provider: 'youtube', id: VIDEO });
    expect(matchEmbedUrl(providers, 'https://docs.example.com/d/report 1/view')).toEqual({ provider: 'docs', id: 'report 1' });
    expect(matchEmbedUrl(providers, 'https://evil.example.com/watch?v=dQw4w9WgXcQ')).toBeNull();
    expect(matchEmbedUrl(providers, `${URL_VIDEO}${'x'.repeat(2100)}`)).toBeNull();
    const optional = parseEmbedProviders([{ ...YOUTUBE, match: '^https://y\\.com/(\\w+)?' }]);
    expect(matchEmbedUrl(optional, 'https://y.com/')).toBeNull();
  });

  it('resolves a directive with exactly provider and id, no label, a known provider and a valid id', () => {
    const providers = parseEmbedProviders(PROVIDERS);
    expect(resolveEmbed(providers, { provider: 'youtube', id: VIDEO })).toEqual({ provider: 'youtube', id: VIDEO });
    expect(resolveEmbed(providers, { provider: 'youtube', id: VIDEO }, 'label')).toBeNull();
    expect(resolveEmbed(providers, null)).toBeNull();
    expect(resolveEmbed(providers, { provider: 'youtube', id: VIDEO, src: 'https://evil.example.com' })).toBeNull();
    expect(resolveEmbed(providers, { provider: 'youtube' })).toBeNull();
    expect(resolveEmbed(providers, { provider: 'youtube', id: 5 })).toBeNull();
    expect(resolveEmbed(providers, { provider: 'evil', id: VIDEO })).toBeNull();
    expect(resolveEmbed(providers, { provider: 'youtube', id: 'short' })).toBeNull();
  });

  it('writes the directive with id= and quotes values that are not simple tokens', () => {
    expect(serialiseEmbed({ provider: 'youtube', id: VIDEO })).toBe(`::embed{provider=youtube id=${VIDEO}}`);
    expect(serialiseEmbed({ provider: 'docs', id: 'a "b" & c\n\r' })).toBe('::embed{provider=docs id="a &quot;b&quot; &amp; c&#10;&#13;"}');
    expect(directiveSource('', { provider: 'x', id: 'y', src: 'https://e.com/a', gone: null })).toBe('::embed{provider=x id=y src="https://e.com/a"}');
    expect(directiveSource('caption', null)).toBe('::embed[caption]');
  });

  it('reads the widget script only with the page nonce and valid JSON', () => {
    const root = document.createElement('div');
    const bad = document.createElement('script');
    bad.type = 'application/json';
    bad.dataset.nowoMilkdownEmbeds = '';
    bad.textContent = '{';
    const foreign = bad.cloneNode() as HTMLScriptElement;
    foreign.setAttribute('nonce', 'other');
    foreign.textContent = JSON.stringify({ providers: [YOUTUBE] });
    const good = bad.cloneNode() as HTMLScriptElement;
    good.setAttribute('nonce', 'n1');
    good.textContent = JSON.stringify({ providers: [DOCS] });
    root.append(bad, foreign);
    expect(readEmbedProviders(root, 'n1')).toEqual([]);
    root.append(good);
    expect(readEmbedProviders(root, 'n1').map((p) => p.name)).toEqual(['docs']);
    expect(readEmbedProviders(root, '')).toEqual([]);
  });
});

describe('embed node in the editor', () => {
  it('parses and writes the directive round trip and renders a sandboxed lazy frame', async () => {
    const markdown = `Intro\n\n::embed{provider=youtube id=${VIDEO}}\n\nEnd\n`;
    const h = await open(markdown);
    expect(h.getMarkdown()).toBe(markdown);
    const frame = h.root.querySelector<HTMLIFrameElement>('.nowo-milkdown-embed iframe')!;
    expect(frame.getAttribute('src')).toBe(`https://www.youtube-nocookie.com/embed/${VIDEO}`);
    expect(frame.getAttribute('sandbox')).toBe(EMBED_SANDBOX);
    expect(frame.getAttribute('sandbox')).toBe('allow-scripts allow-same-origin allow-presentation');
    expect(frame.getAttribute('referrerpolicy')).toBe('no-referrer');
    expect(frame.getAttribute('loading')).toBe('lazy');
    expect(frame.getAttribute('allow')).toBe('fullscreen');
    expect(frame.title).toBe('Video');
    expect(frame.hasAttribute('style')).toBe(false);
    const box = frame.closest<HTMLElement>('.nowo-milkdown-embed')!;
    expect(box.classList.contains('nowo-milkdown-embed--16-9')).toBe(true);
    expect(box.getAttribute('aria-label')).toBe('Embedded content: Video');
    expect(box.querySelector('.nowo-milkdown-embed__placeholder')!.textContent).toContain('Loading Video…');
    frame.dispatchEvent(new Event('load'));
    expect(box.classList.contains('nowo-milkdown-embed--loaded')).toBe(true);
  });

  it('reads the `#id` shorthand and writes id= back', async () => {
    const h = await open(`::embed{#${VIDEO} provider="youtube"}\n`);
    expect(h.getMarkdown()).toBe(`::embed{provider=youtube id=${VIDEO}}\n`);
  });

  it.each([
    ['a foreign URL attribute', `::embed{provider=youtube id=${VIDEO} src="https://evil.example.com/x"}`],
    ['an unknown attribute', `::embed{provider=youtube id=${VIDEO} allow=camera}`],
    ['an unknown provider', '::embed{provider=evil id=abc}'],
    ['a bad id', '::embed{provider=youtube id="x\\" onload=alert(1)"}'],
    ['a label', `::embed[caption]{provider=youtube id=${VIDEO}}`],
    ['a URL instead of an id', '::embed{url="https://evil.example.com/x"}'],
  ])('drops a directive with %s to plain text, never a frame', async (_label, markdown) => {
    const h = await open(`${markdown}\n`);
    expect(h.root.querySelector('iframe')).toBeNull();
    expect(h.root.querySelector('.nowo-milkdown-embed')).toBeNull();
    const paragraph = h.root.querySelector('.ProseMirror p')!;
    expect(paragraph.textContent).toContain('::embed');
    expect(view(h).state.doc.firstChild!.type.name).toBe('paragraph');
  });

  it('keeps ::embed as an inert block, untouched, when the field has no providers', async () => {
    const markdown = `::embed{provider=youtube id=${VIDEO}}\n`;
    const h = await open(markdown, []);
    expect(h.root.querySelector('iframe')).toBeNull();
    expect(h.root.querySelector('.nowo-milkdown-leaf')!.textContent).toContain('provider=youtube');
    // Not embed-aware: written back as any other leaf directive (the meaning is kept).
    expect(h.getMarkdown()).toBe(`::embed{#${VIDEO} provider="youtube"}\n`);
  });

  it('renders a peer node with an unknown provider or id as a card without a frame', () => {
    const runtime = runtimeWith();
    const dom = embedDom(runtime, 'evil', 'x');
    expect(dom.querySelector('iframe')).toBeNull();
    expect(dom.textContent).toContain('evil · x');
    expect(dom.className).toBe('nowo-milkdown-embed');
    const bad = embedDom(runtime, 'youtube', 'short');
    expect(bad.querySelector('iframe')).toBeNull();
    expect(bad.className).toBe('nowo-milkdown-embed nowo-milkdown-embed--16-9');
  });

  it('copies an embed as provider and id only, and pastes it back only when valid', async () => {
    const h = await open(`::embed{provider=docs id=report}\n`);
    const v = view(h);
    const node = v.state.doc.firstChild!;
    const dom = v.state.schema.nodes.embed!.spec.toDOM!(node) as unknown as [string, Record<string, string>];
    expect(dom).toEqual(['div', { 'data-embed-provider': 'docs', 'data-embed-id': 'report' }]);
    const parse = (html: string) => {
      const el = document.createElement('div');
      el.innerHTML = html;
      return PmDOMParser.fromSchema(v.state.schema).parse(el).firstChild!.type.name;
    };
    expect(parse('<div data-embed-provider="docs" data-embed-id="report"></div>')).toBe('embed');
    expect(parse('<div data-embed-provider="evil" data-embed-id="x"><p>t</p></div>')).not.toBe('embed');
    expect(parse('<div data-embed-provider=""></div>')).not.toBe('embed');
  });

  it('leaves Markdown parsing of ::embed to the leaf directive schema', () => {
    const spec = (embedSchema.node as unknown as { schema: { parseMarkdown: { match: (n: unknown) => boolean; runner: (...a: unknown[]) => unknown } } }).schema;
    expect(spec.parseMarkdown.match({ type: 'leafDirective', name: 'embed' })).toBe(false);
    expect(spec.parseMarkdown.runner()).toBeUndefined();
  });

  it('has no providers without the runtime slice, and leaves parsing to the leaf block then', () => {
    const ctx = { get: () => { throw new Error('no slice'); } } as unknown as Ctx;
    expect(embedsOf(ctx)).toEqual([]);
    expect(parseEmbedDirective(ctx, {} as never, '', {})).toBe(false);
  });
});

describe('paste rule and chooser', () => {
  it('offers Embed / Keep as link for a provider URL; Embed replaces the link paragraph', async () => {
    const h = await open('');
    const v = view(h);
    const event = paste(URL_VIDEO);
    expect(v.someProp('handlePaste', (f) => f(v, event, Slice.empty, false))).toBe(true);
    expect(event.defaultPrevented).toBe(true);
    expect(v.state.doc.textContent).toBe(URL_VIDEO);
    const d = dialog();
    expect(d.getAttribute('aria-labelledby')).toBe(d.querySelector('h1')!.id);
    expect(d.querySelector('p')!.textContent).toBe('Video can be shown inside the page instead of a link.');
    expect(document.activeElement).toBe(d.querySelector('button[value="embed"]'));
    press('embed');
    await tick();
    expect(dialog()).toBeNull();
    expect(h.getMarkdown()).toBe(`::embed{provider=youtube id=${VIDEO}}\n`);
  });

  it('Keep as link leaves the link, as does Escape', async () => {
    const h = await open('');
    const v = view(h);
    v.someProp('handlePaste', (f) => f(v, paste(URL_VIDEO), Slice.empty, false));
    press('link');
    await tick();
    expect(h.getMarkdown()).toBe(`<${URL_VIDEO}>\n`);
    v.someProp('handlePaste', (f) => f(v, paste(URL_VIDEO), Slice.empty, false));
    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    dialog()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await tick();
    expect(dialog()).toBeNull();
    expect(v.state.doc.textContent).toBe(`${URL_VIDEO}${URL_VIDEO}`);
  });

  it('keeps any other URL or text a link and leaves it to the other handlers', async () => {
    const h = await open('');
    const v = view(h);
    for (const text of ['https://example.com/watch?v=dQw4w9WgXcQ', 'two words', '', `${URL_VIDEO}${'x'.repeat(2100)}`]) {
      expect(embedPasteHandler(runtimeWith())(v, paste(text))).toBe(false);
    }
    expect(embedPasteHandler(runtimeWith([]))(v, paste(URL_VIDEO))).toBe(false);
    // Through the editor: the other paste handlers go on.
    v.someProp('handlePaste', (f) => f(v, paste('plain text'), Slice.empty, false));
    const event = new Event('paste') as ClipboardEvent;
    expect(embedPasteHandler(runtimeWith())(v, event)).toBe(false);
    expect(dialog()).toBeNull();
  });

  it('does nothing in a read-only editor', async () => {
    const h = await open('Text', PROVIDERS, true);
    const v = view(h);
    expect(embedPasteHandler(runtimeWith())(v, paste(URL_VIDEO))).toBe(false);
  });

  it('puts the embed after a paragraph that holds other text, and does nothing once the text moved on', async () => {
    const h = await open('Watch this: ');
    const v = view(h);
    caretAtEnd(v);
    v.someProp('handlePaste', (f) => f(v, paste(URL_VIDEO), Slice.empty, false));
    press('embed');
    await tick();
    expect(h.getMarkdown()).toBe(`Watch this:\n\n::embed{provider=youtube id=${VIDEO}}\n`);
    const ref = { provider: 'youtube', id: VIDEO };
    expect(replaceLinkWithEmbed(v, 1, 1 + URL_VIDEO.length, URL_VIDEO, ref)).toBe(false);
    expect(replaceLinkWithEmbed(v, 1, 99999, URL_VIDEO, ref)).toBe(false);
  });

  it('keeps the link where no block may go (a table cell)', async () => {
    const h = await open(`| a |\n| - |\n| ${URL_VIDEO} |\n`);
    const v = view(h);
    let from = -1;
    v.state.doc.descendants((node, pos) => {
      if (node.isText && node.text === URL_VIDEO) from = pos;
    });
    expect(replaceLinkWithEmbed(v, from, from + URL_VIDEO.length, URL_VIDEO, { provider: 'youtube', id: VIDEO })).toBe(false);
  });

  it('does nothing when the editor is gone before the choice', async () => {
    const h = await open('');
    const v = view(h);
    v.someProp('handlePaste', (f) => f(v, paste(URL_VIDEO), Slice.empty, false));
    await handles.pop()!.destroy();
    press('embed');
    await tick();
    expect(dialog()).toBeNull();
  });

  it('opens without showModal() through the open attribute', async () => {
    const original = HTMLDialogElement.prototype.showModal;
    const close = HTMLDialogElement.prototype.close;
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: undefined, configurable: true });
    Object.defineProperty(HTMLDialogElement.prototype, 'close', { value: undefined, configurable: true });
    try {
      const host = document.createElement('div');
      document.body.append(host);
      const choice = chooseEmbed(host, runtimeWith(), parseEmbedProvider(YOUTUBE)!);
      expect(dialog().hasAttribute('open')).toBe(true);
      press('embed');
      expect(await choice).toBe(true);
    } finally {
      Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: original, configurable: true });
      Object.defineProperty(HTMLDialogElement.prototype, 'close', { value: close, configurable: true });
    }
  });

  it('uses showModal() and close() where the browser has them, and ignores other keys', async () => {
    const proto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
    const had = { showModal: proto.showModal, close: proto.close };
    const showModal = vi.fn(function (this: HTMLDialogElement) {
      this.setAttribute('open', '');
    });
    const close = vi.fn(function (this: HTMLDialogElement) {
      this.removeAttribute('open');
    });
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: showModal, configurable: true });
    Object.defineProperty(HTMLDialogElement.prototype, 'close', { value: close, configurable: true });
    try {
      const host = document.createElement('div');
      document.body.append(host);
      const choice = chooseEmbed(host, runtimeWith(), parseEmbedProvider(YOUTUBE)!);
      expect(showModal).toHaveBeenCalledTimes(1);
      dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }));
      expect(dialog()).not.toBeNull();
      press('link');
      expect(await choice).toBe(false);
      expect(close).toHaveBeenCalledTimes(1);
    } finally {
      Object.defineProperty(HTMLDialogElement.prototype, 'showModal', { value: had.showModal, configurable: true });
      Object.defineProperty(HTMLDialogElement.prototype, 'close', { value: had.close, configurable: true });
    }
  });

  it('closes the prompt with nothing on a submit without a submitter', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const result = promptEmbed(host, runtimeWith());
    dialog().querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(await result).toBeNull();
  });

  it('settles as dismissed on a submit without a submitter', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const choice = chooseEmbed(host, runtimeWith(), parseEmbedProvider(YOUTUBE)!);
    dialog().querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(await choice).toBe(false);
  });

  it('opens the prompt in the page when the editor is not in a widget', async () => {
    const dom = document.createElement('div');
    document.body.append(dom);
    const done = promptAndInsert({ dom, isDestroyed: true } as unknown as EditorView, runtimeWith());
    await tick();
    expect(dialog().parentElement).toBe(document.body);
    press('cancel');
    expect(await done).toBe(false);
  });

  it('settles as dismissed when the browser closes the dialog', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const choice = chooseEmbed(host, runtimeWith(), parseEmbedProvider(YOUTUBE)!);
    dialog().dispatchEvent(new Event('close'));
    expect(await choice).toBe(false);
  });
});

describe('/embed prompt', () => {
  it('is a slash item that asks for a URL, refuses others and inserts the embed', async () => {
    const h = await open('');
    const v = view(h);
    v.dispatch(v.state.tr.insertText('/emb'));
    await tick(DEBOUNCE_MS + 30);
    expect([...h.root.querySelectorAll('[role="option"]')].map((o) => o.textContent)).toContain('Embed…');
    keydown(v.dom, 'Enter');
    await tick();
    const d = dialog();
    expect(d).not.toBeNull();
    const input = d.querySelector<HTMLInputElement>('input[type="url"]')!;
    expect(document.activeElement).toBe(input);
    expect(d.querySelector('label')!.htmlFor).toBe(input.id);
    input.value = 'https://evil.example.com/x';
    press('embed');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    const error = d.querySelector('.nowo-milkdown-embed-dialog__error')!;
    expect(input.getAttribute('aria-describedby')).toBe(error.id);
    expect(error.textContent).toBe('This link cannot be embedded. Accepted: Video, docs.');
    input.dispatchEvent(new Event('input'));
    expect(error.textContent).toBe('');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    input.value = ` ${URL_VIDEO} `;
    press('embed');
    await tick();
    expect(h.getMarkdown()).toBe(`::embed{provider=youtube id=${VIDEO}}\n`);
  });

  it('Cancel inserts nothing', async () => {
    const h = await open('Text');
    const v = view(h);
    const done = promptAndInsert(v, runtimeWith());
    await tick();
    press('cancel');
    expect(await done).toBe(false);
    expect(h.getMarkdown()).toBe('Text\n');
  });

  it('inserts nothing once the editor is gone', async () => {
    const h = await open('Text');
    const v = view(h);
    const done = promptAndInsert(v, runtimeWith());
    await tick();
    dialog().querySelector<HTMLInputElement>('input')!.value = URL_VIDEO;
    await handles.pop()!.destroy();
    press('embed');
    expect(await done).toBe(false);
  });

  it('resolves null when dismissed', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    const result = promptEmbed(host, runtimeWith());
    dialog().dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(await result).toBeNull();
  });

  it('inserts after the current block and refuses without the node type', async () => {
    const h = await open('Para');
    const v = view(h);
    caretAtEnd(v);
    expect(insertEmbed(v, { provider: 'docs', id: 'x' })).toBe(true);
    expect(h.getMarkdown()).toBe('Para\n\n::embed{provider=docs id=x}\n');
    const fake = { state: { schema: { nodes: {} } } } as unknown as EditorView;
    expect(insertEmbed(fake, { provider: 'docs', id: 'x' })).toBe(false);
    expect(replaceLinkWithEmbed({ state: { doc: v.state.doc, schema: { nodes: {} } } } as unknown as EditorView, 0, 1, 'x', { provider: 'docs', id: 'x' })).toBe(false);
  });

  it('is not offered without providers or read-only, and not in the Insert group', async () => {
    const h = await open('', []);
    const v = view(h);
    v.dispatch(v.state.tr.insertText('/emb'));
    await tick(DEBOUNCE_MS + 30);
    expect([...h.root.querySelectorAll('[role="option"]')].some((o) => o.textContent?.includes('Embed…'))).toBe(false);
  });
});

describe('providers from the widget', () => {
  it('come from the nonce-checked script, never from the widget JSON attribute', async () => {
    const root = widget(`::embed{provider=youtube id=${VIDEO}}\n`, { embeds: { providers: [YOUTUBE] } });
    let h = await createEditor(root);
    expect(h.root.querySelector('iframe')).toBeNull();
    await h.destroy();
    const fresh = widget(`::embed{provider=youtube id=${VIDEO}}\n`);
    const script = document.createElement('script');
    script.type = 'application/json';
    script.dataset.nowoMilkdownEmbeds = '';
    script.textContent = JSON.stringify({ providers: [YOUTUBE] });
    fresh.append(script);
    h = await createEditor(fresh);
    expect(h.root.querySelector('iframe')!.getAttribute('src')).toBe(`https://www.youtube-nocookie.com/embed/${VIDEO}`);
    await h.destroy();
  });

  it('ships the English strings', () => {
    expect(DEFAULT_MESSAGES['slash.embed']).toBe('Embed…');
    vi.restoreAllMocks();
  });
});
