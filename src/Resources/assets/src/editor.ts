/**
 * Builds one editor on a widget root rendered by `MilkdownEditorType`:
 *
 *   <div class="nowo-milkdown" data-nowo-milkdown-options="{…}">
 *     <textarea hidden>Markdown</textarea>
 *   </div>
 *
 * The textarea keeps the Markdown (the form value); the editor writes back on every change and on submit.
 */
import { CrepeBuilder } from '@milkdown/crepe/builder';
import { editorViewCtx, editorViewOptionsCtx } from '@milkdown/kit/core';
import { headingIdGenerator, headingSchema, syncHeadingIdPlugin } from '@milkdown/kit/preset/commonmark';
import { uploadConfig } from '@milkdown/kit/plugin/upload';
import { $prose, replaceAll } from '@milkdown/kit/utils';
import type { EditorView } from '@milkdown/kit/prose/view';
import { addFeatures } from './features';
import { createPageResolver } from './link-titles';
import { createUserResolver } from './user-names';
import { pageHostConfig, pageNonce, parseOptions, sameOrigin } from './options';
import { parseEmbedProviders, readEmbedProviders } from './embed/providers';
import { embedPasteHandler } from './embed/commands';
import { parsePreviewTypes, withUrlPatterns } from './host';
import { directives } from './nodes/directives';
import { hostLinkSchema, imageAttributesSchema, imageLiftRemark, imageView } from './nodes/image';
import { inlineRefs, mentionNameView } from './nodes/inline-refs';
import { taskListView } from './nodes/task-list';
import { editableWatchPlugin } from './plugins/editable';
import { editableAttributes, watchControls } from './plugins/a11y';
import { keyboardPlugin } from './plugins/keyboard';
import { suggestPlugin } from './plugins/suggest';
import { defaultRuntime, pickerAvailable, runtimeCtx, t, type Runtime } from './runtime';
import { glyph } from './ui/icons';
import { assetUrl } from './assets';
import { openPickerAtCaret } from './icons/open';
import { buildTriggers, fetchJson, slashItems } from './triggers';
import { insertItems, type InsertItem } from './commands/insert';
import { createFileDrop } from './plugins/file-drop';
import { insertButtonPlugin } from './plugins/insert-button';
import { HEADING_PREFIX, slug } from './plugins/heading-slug';
import { STABLE_IDS_FEATURE, extendHeading } from './nodes/heading';
import type { EditorOptions } from './types';
import type { MercureProvider } from './collab/mercure-provider';
import type { CommentsApi, CommentsHost, ThreadUi, YjsAnchors } from './comments/index';


/** Hidden field a save from a live collaborative session carries (the topic): the host keeps the shared log (1.2). */
export const SESSION_FIELD = '_nowo_milkdown_collab';
/** Hidden field next to it (1.11): the sequence number of the host's log that this save's text includes. */
export const SESSION_SEQ_FIELD = '_nowo_milkdown_collab_seq';
/** Hidden field (1.12): the log this editor's text came from. Sent on any save of an editor that was bound, online or not. */
export const SESSION_EPOCH_FIELD = '_nowo_milkdown_collab_epoch';
export type MilkdownEditorHandle = {
  root: HTMLElement;
  textarea: HTMLTextAreaElement;
  options: EditorOptions;
  builder: CrepeBuilder;
  getMarkdown: () => string;
  setMarkdown: (markdown: string) => void;
  focus: () => void;
  destroy: () => Promise<void>;
  provider: MercureProvider | null;
  /** `comments` API (1.6); undefined when the feature is off. */
  comments?: CommentsApi;
};

let sequence = 0;
/** How long a transient confirmation stays in the live region (ms, 1.5.1). */
export const STATUS_CLEAR_MS = 4000;
export const normaliseNewlines = (value: string): string => value.replace(/\r\n?/g, '\n');

/**
 * Whether the widget currently renders dark (explicit theme, or `auto` and a dark colour scheme).
 *
 * @param root - The widget root
 * @returns True for dark rendering
 */
export function isDark(root: HTMLElement): boolean {
  const theme = root.dataset.theme;
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  const host = root.parentElement?.closest<HTMLElement>('[data-theme]');
  if (host) return host.dataset.theme === 'dark';
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Moves the focus to the last control before an element that takes it. A stop may look fine and still refuse: `inert`, a
 * disabled fieldset, outside an open modal dialog. Only focus moving proves it.
 *
 * @param element - Where the focus is
 * @returns Whether the focus moved
 */
function focusPreviousStop(element: HTMLElement): boolean {
  const doc = element.ownerDocument;
  const selector = 'a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]';
  const stops = [...doc.querySelectorAll<HTMLElement>(selector)].filter((stop) => {
    if (!(element.compareDocumentPosition(stop) & Node.DOCUMENT_POSITION_PRECEDING)) return false;
    if (Number(stop.getAttribute('tabindex') ?? 0) < 0 || (stop as HTMLButtonElement).disabled) return false;
    return stop.getClientRects().length > 0 && doc.defaultView?.getComputedStyle(stop).visibility === 'visible';
  });
  for (const stop of stops.reverse()) {
    stop.focus();
    if (doc.activeElement === stop) return true;
  }
  return false;
}

/** The form label of the textarea becomes the editable's name (`aria-labelledby`); a click on it focuses the editor. */
function labelFor(textarea: HTMLTextAreaElement): HTMLLabelElement | null {
  if (!textarea.id) return null;
  const label = document.querySelector<HTMLLabelElement>(`label[for="${CSS.escape(textarea.id)}"]`);
  if (label && !label.id) label.id = `${textarea.id}_label`;
  return label;
}

function chrome(root: HTMLElement, runtime: Runtime) {
  const bar = document.createElement('div');
  bar.className = 'nowo-milkdown__actions';
  const surface = document.createElement('div');
  surface.className = 'nowo-milkdown__surface';
  const status = document.createElement('div');
  status.className = 'nowo-milkdown__status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const alert = document.createElement('div');
  alert.className = 'nowo-milkdown__alert';
  alert.setAttribute('role', 'alert');
  root.append(bar, surface, status, alert);
  // 1.5.1: confirmations ("Copied as Markdown") are transient: cleared after a few seconds and on the next action.
  let clearTimer: ReturnType<typeof setTimeout> | null = null;
  let transientText: string | null = null;
  const clearTransient = (): void => {
    if (clearTimer) clearTimeout(clearTimer);
    clearTimer = null;
    if (transientText !== null && status.textContent === transientText) status.textContent = '';
    transientText = null;
  };
  const announce = (key: string, params: Record<string, string | number>, error = false, transient = false): void => {
    clearTransient();
    const text = t(runtime, key, params);
    (error ? alert : status).textContent = text;
    if (!error) alert.textContent = '';
    if (transient && !error) {
      transientText = text;
      clearTimer = setTimeout(clearTransient, STATUS_CLEAR_MS);
    }
  };
  surface.addEventListener('keydown', clearTransient);
  surface.addEventListener('pointerdown', clearTransient);
  return { bar, surface, status, announce };
}

function actionButton(bar: HTMLElement, label: string, onClick: () => void, icon: string | null = null): HTMLButtonElement {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'nowo-milkdown__action';
  // 1.7 `toolbar_icons`: a decorative glyph before the label (the label stays the accessible name).
  const art = icon ? glyph(icon, 'nowo-milkdown__action-icon') : null;
  if (art) button.append(art);
  button.append(label);
  button.addEventListener('click', onClick);
  bar.append(button);
  return button;
}

/**
 * Builds the editor of one widget root.
 *
 * @param root - The widget root holding the textarea and the options JSON
 * @param overrides - Options that replace the parsed ones (tests, programmatic use)
 * @returns The editor handle once Milkdown is created (and collaboration connected)
 */
export async function createEditor(root: HTMLElement, overrides: Partial<EditorOptions> = {}): Promise<MilkdownEditorHandle> {
  const textarea = root.querySelector<HTMLTextAreaElement>('textarea');
  if (!textarea) throw new Error('nowo-milkdown: the widget has no textarea');
  const options: EditorOptions = { ...parseOptions(root.dataset.nowoMilkdownOptions), ...pageHostConfig(root.ownerDocument), ...overrides };
  // 1.13: plain URLs of `host_url_patterns` are host references of these schemes.
  options.hostSchemes = withUrlPatterns(options.hostSchemes, options.hostUrlPatterns, options.hostUrlHosts);
  const pages = createPageResolver(options.linkTitleUrl);
  const users = createUserResolver(options.mentionDisplay === 'name' ? options.userTitleUrl : null);
  const runtime: Runtime = {
    ...defaultRuntime(),
    messages: options.messages,
    spriteUrl: options.iconSpriteUrl,
    icons: new Set(options.icons),
    catalogUrl: options.iconCatalog ? assetUrl('icons/') : null,
    menuIcons: options.menuIcons,
    resolvePage: pages.resolve,
    resolveUser: users.resolve,
    features: new Set(options.features),
    colors: options.colors,
    nonce: options.nonce,
    dark: () => isDark(root),
    hostSchemes: options.hostSchemes,
    previewSandbox: options.previewSandbox,
    previewWrittenUrls: options.previewWrittenUrls === true,
    previewTypes: parsePreviewTypes(options.previewTypes),
    maxPreviews: options.maxPreviews,
    // 1.20 (ME-EMBEDS): the widget's nonce'd providers script, or the host's own `createEditor()` option.
    embeds: options.embeds !== undefined ? parseEmbedProviders(options.embeds) : readEmbedProviders(root, pageNonce(root.ownerDocument)),
  };
  // 1.18 `link_picker`: one picker for the link button, Mod-k, `[[` and *Edit link* (a lazy chunk, loaded on first use).
  if (options.features.includes('link_picker') && !options.readonly) {
    const pageCandidates = options.suggestions['[['];
    const candidatesUrl = pageCandidates && sameOrigin(pageCandidates) ? pageCandidates : null;
    runtime.linkPickerPages = candidatesUrl !== null;
    runtime.openLinkPicker = (view, init, onCancel) =>
      void import('./commands/link').then((m) =>
        m.openLinkPicker(view, runtime, { root, candidatesUrl, sectionsUrl: options.linkSections, schemes: options.linkSchemes, fetcher: fetchJson }, init, onCancel),
      );
  }
  root.classList.add('nowo-milkdown');
  root.dataset.theme = options.theme;
  root.style.setProperty('--nowo-milkdown-min-height', options.minHeight);
  textarea.hidden = true;
  textarea.value = normaliseNewlines(textarea.value);
  const { bar, surface, status, announce } = chrome(root, runtime);
  if (options.version) root.insertBefore((await import('./version')).versionBanner(root, options.version, runtime), bar);
  const label = labelFor(textarea);
  const initial = textarea.value;
  // 1.9 (ME-5): an upload may answer with a host reference instead of a URL.
  if (options.upload) options.upload.hostSchemes = options.hostSchemes;
  // 1.8 (ME-3): drop / paste of several files with a placeholder each; also cancels file drops on read-only editors
  // and fields without uploads (a hint instead of the browser opening the file or Crepe inserting a blob: image).
  const fileDrop = createFileDrop({ upload: options.upload, cards: options.features.includes('file_cards'), runtime, announce });
  const upload = options.readonly ? null : options.upload;
  /** Opens the file picker and uploads the files at the caret (action bar, `/file`, *Insert*). */
  const pickFiles = (view: EditorView, fileView?: string): void => {
    if (!upload) return;
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    if (upload.accept.length) input.accept = upload.accept.join(',');
    input.addEventListener('change', () => {
      const files = Array.from(input.files ?? []);
      if (!files.length || view.isDestroyed) return;
      void fileDrop.uploadFiles(view, files, view.state.selection.from, fileView).then(() => {
        if (!view.isDestroyed) view.focus();
      });
    });
    input.click();
  };
  if (upload) runtime.pickFiles = pickFiles;

  // 1.10: with collaboration too the editor starts on the field's content, read-only until the wait is over.
  const builder = new CrepeBuilder({ root: surface, defaultValue: initial });
  const editor = builder.editor;
  // 1.18: the preset rewrote every heading id from its text after each change, on every peer (remote changes included),
  // with `-#2` duplicates; ids are now kept in the node (and in the Markdown when they differ from the slug).
  await editor.remove(syncHeadingIdPlugin);
  const collabModule = options.collaboration ? await import('./collab/index') : null;
  // 1.3: the context menu is a lazy chunk, loaded only when the field enables it.
  const contextMenuModule = options.features.includes('context_menu') ? await import('./plugins/context-menu') : null;
  const blockActionsModule = options.features.includes('block_actions') ? await import('./plugins/block-actions') : null;
  const colorsModule = options.features.includes('colors') ? await import('./commands/colors') : null;
  // 1.5: smart paste and Paste / Copy as Markdown.
  const clipboardModule = options.features.includes('markdown_clipboard') ? await import('./commands/markdown-clipboard') : null;
  // 1.6: comment highlights, anchors and events (a lazy chunk); the thread component is another chunk.
  const commentsModule = options.comments ? await import('./comments/index') : null;
  let yjs: YjsAnchors | null = null;
  let threadUi: ThreadUi | null = null;
  const commentsHost: CommentsHost | null = options.comments
    ? { root, announce: (key, params) => announce(key, params), yjs: () => yjs, canCreate: options.comments.canCreate }
    : null;
  editor
    .config((ctx) => {
      ctx.set(runtimeCtx.key, runtime);
      // Editor heading ids are always prefixed (`nowo-h-<slug>`): Milkdown's default id is the bare heading text, which
      // a heading could use to take over a host element id, e.g. the comments drawer (audit DW-M2).
      ctx.set(headingIdGenerator.key, (node) => HEADING_PREFIX + slug(node.textContent));
      // 1.18: the heading node reads and writes the `{#id}` suffix and validates its id attribute (nodes/heading.ts).
      ctx.update(headingSchema.key, extendHeading);
      ctx.update(editorViewOptionsCtx, (prev) => ({
        ...prev,
        attributes: { ...editableAttributes(options.label || t(runtime, 'editor.label'), label?.id ?? null, options.readonly), id: `nowo-milkdown-${++sequence}` },
      }));
      // Milkdown's own upload plugin never inserts anything (the file drop props above run first; this is a backstop).
      ctx.update(uploadConfig.key, (prev) => ({ ...prev, uploader: async () => [] }));
      ctx.update(editorViewOptionsCtx, (prev) => ({
        ...prev,
        handleDOMEvents: { ...prev.handleDOMEvents, ...fileDrop.props.handleDOMEvents },
        handlePaste: (view, event, slice, forcedPlain) => fileDrop.props.handlePaste(view, event) || (prev.handlePaste?.(view, event, slice, forcedPlain) ?? false),
      }));
      if (clipboardModule) {
        // A view prop runs before Milkdown's clipboard plugin (which would take the HTML path).
        const smart = clipboardModule.smartPaste(clipboardModule.markdownIo(ctx));
        ctx.update(editorViewOptionsCtx, (prev) => ({
          ...prev,
          handlePaste: (view, event, slice, forcedPlain) => smart(view, event) || (prev.handlePaste?.(view, event, slice, forcedPlain) ?? false),
          // DN-L1: every other paste path drops unsafe link and image targets the same way.
          transformPasted: (slice, view, plain) => clipboardModule.cleanPasted(prev.transformPasted ? prev.transformPasted(slice, view, plain) : slice, options.hostSchemes),
        }));
      }
      // 1.20 (ME-EMBEDS): a pasted provider URL offers *Embed* / *Keep as link* (first: before the smart paste).
      if (runtime.embeds.length > 0 && !options.readonly) {
        const embedPaste = embedPasteHandler(runtime);
        ctx.update(editorViewOptionsCtx, (prev) => ({
          ...prev,
          handlePaste: (view, event, slice, forcedPlain) => embedPaste(view, event) || (prev.handlePaste?.(view, event, slice, forcedPlain) ?? false),
        }));
      }
    })
    .use(runtimeCtx)
    .use(inlineRefs)
    .use(directives)
    .use(imageAttributesSchema)
    .use(taskListView)
    .use(editableWatchPlugin)
    .use(suggestPlugin((ctx) => buildTriggers(ctx, { options, runtime, remember: pages.remember, rememberUser: users.remember })))
    .use(keyboardPlugin)
    .use($prose(() => fileDrop.plugin));
  if (options.mentionDisplay === 'name') editor.use(mentionNameView);
  // 1.9: other fields keep Milkdown's plain `<img>`.
  const hosted = Object.keys(options.hostSchemes).length > 0;
  if (hosted || options.features.includes('image_block')) editor.use(imageView);
  if (hosted) editor.use(hostLinkSchema);
  // Without the feature `{width=…}` stays text, as the renderer without `markdown.image_block` shows it (audit GX-I5).
  if (options.features.includes('image_block')) editor.use(imageLiftRemark);
  if (options.features.includes('insert_button') && !options.readonly) editor.use(insertButtonPlugin);
  // Set once the editor exists: what it does on its own while it is created (heading ids) is not an edit.
  let waiting = false;
  let clicked = false;
  let documentChanged = (): void => undefined;
  if (collabModule) editor.use(collabModule.collab).use($prose(() => collabModule.waitPlugin(() => waiting, () => documentChanged())));
  if (contextMenuModule) editor.use(contextMenuModule.contextMenuPlugin);
  if (blockActionsModule) editor.use(blockActionsModule.blockActionsPlugin(options.features.includes('block_drag')));
  if (colorsModule) editor.use(colorsModule.colorMenuPlugin);
  if (clipboardModule) editor.use(clipboardModule.markdownClipboardPlugin((key, error) => announce(key, {}, error, true)));
  // RV-L3 (1.18): DOM heading ids are always unique (the preset's `-#2` rewrite is gone); `heading_ids` keeps its name.
  editor.use((await import('./plugins/heading-ids')).headingIdsPlugin);
  // 1.18: frozen heading ids (on leave, and unique after a split, paste or drop).
  if (options.features.includes(STABLE_IDS_FEATURE)) editor.use((await import('./plugins/heading-stable-ids')).stableIdsPlugin);
  if (runtime.openLinkPicker) editor.use((await import('./plugins/link-trigger')).linkTriggerPlugin);
  if (commentsModule && commentsHost) commentsModule.useComments(editor, commentsHost, () => threadUi);
  await addFeatures(builder, options, runtime);

  // 1.10: what collaboration writes to the field. Null: nothing, while there is no document to write from.
  let fieldValue: (markdown: string) => string | null = (markdown) => markdown;
  builder.on((api) =>
    api.markdownUpdated((_ctx, markdown) => {
      const value = fieldValue(markdown);
      if (value === null || textarea.value === value) return;
      textarea.value = value;
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      textarea.dispatchEvent(new Event('change', { bubbles: true }));
    }),
  );
  if (options.readonly || collabModule) builder.setReadonly(true);
  await builder.create();
  waiting = collabModule !== null;

  const getMarkdown = (): string => builder.getMarkdown();
  const sync = (): void => {
    const value = fieldValue(getMarkdown());
    if (value !== null) textarea.value = value;
  };
  const form = textarea.form;
  form?.addEventListener('submit', sync, true);
  form?.addEventListener('formdata', sync, true);
  const focus = (): void => {
    // Read-only, the editor cannot take the focus: the surface holds it until the wait ends.
    if (waiting) {
      clicked = true;
      surface.focus({ preventScroll: true });
      return;
    }
    editor.action((ctx) => ctx.get(editorViewCtx).focus());
  };
  label?.addEventListener('click', focus);
  const unwatch = watchControls(surface, runtime);
  // MUX-41: names the top bar's controls and groups its overflow behind "⋮" on phones.
  const unwatchTopBar = runtime.topBar
    ? (await import('./features/top-bar')).watchTopBar(surface, root, runtime.topBar, runtime, {
        run: (fn) => editor.action(fn),
        focusEditor: () => editor.action((ctx) => ctx.get(editorViewCtx).focus()),
      })
    : (): void => undefined;

  /**
   * *Insert icon* / *Icon…*: the picker at the caret (1.7, inline, never a new block) when the field has icons or the
   * catalog; otherwise types `:` at the caret (a space first after a word), which opens the icon suggestions.
   */
  const startIcon = (view: EditorView): void => {
    if (pickerAvailable(runtime)) {
      void openPickerAtCaret(view, runtime);
      return;
    }
    const { $from } = view.state.selection;
    const before = $from.parent.textBetween(0, $from.parentOffset, undefined, '￼');
    view.dispatch(view.state.tr.insertText(before === '' || /\s$/.test(before) ? ':' : ' :'));
    view.focus();
  };
  const iconsOffered = Boolean(options.suggestions[':'] || pickerAvailable(runtime));

  // 1.8 (ME-2) `action_bar_insert`: [] hides both buttons (`/file`, `/icon`, *Insert* and drop / paste stay).
  if (upload && options.actionBarInsert.includes('file')) {
    actionButton(bar, t(runtime, 'upload.button'), () => editor.action((ctx) => pickFiles(ctx.get(editorViewCtx))), options.toolbarIcons ? 'file-upload' : null);
  }
  if (iconsOffered && !options.readonly && options.actionBarInsert.includes('icon')) {
    actionButton(bar, t(runtime, 'icon.button'), () => editor.action((ctx) => startIcon(ctx.get(editorViewCtx))), options.toolbarIcons ? 'icons' : null);
  }
  // 1.5 `insert_menu`: the *Insert* group of the context menu (file, icon, the `/` blocks of the field).
  if (options.features.includes('insert_menu') && !options.readonly) {
    const actions: InsertItem[] = [];
    if (upload) actions.push({ id: 'file', label: t(runtime, 'menu.insert_file'), run: (view) => pickFiles(view) });
    if (iconsOffered) actions.push({ id: 'icon', label: t(runtime, 'slash.icon'), run: startIcon, inline: true });
    editor.action((ctx) => runtime.insert.push(...insertItems(slashItems(ctx, options, runtime), actions)));
  }
  if (!bar.childElementCount) bar.remove();

  let provider: MercureProvider | null = null;
  let stopCollaboration = (): void => undefined;
  let collabReady: Promise<void> | null = null;
  if (collabModule && options.collaboration) {
    root.dataset.collab = 'connecting';
    root.setAttribute('aria-busy', 'true');
    const topic = options.collaboration.topic;
    const reloadModule = collabModule;
    const actions = [...bar.querySelectorAll('button')];
    actions.forEach((button) => (button.disabled = true));
    // What the editor reads from the field's content, before anyone edits it: the Markdown that means "untouched".
    const untouched = getMarkdown();
    let standalone = false;
    fieldValue = (markdown) => {
      if (waiting) return null;
      // Untouched while standalone: the field keeps the host's own bytes, not a re-serialisation of them.
      return standalone && markdown === untouched ? initial : markdown;
    };

    // 1.10: a save while waiting waits too, at most until the deadline, and then goes on by itself (see USAGE).
    let held: { submitter: HTMLButtonElement | HTMLInputElement | null; name: string; value: string } | null = null;
    const holdSubmit = (event: Event): void => {
      if (!waiting) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const submitter = ((event as SubmitEvent).submitter ?? null) as HTMLButtonElement | HTMLInputElement | null;
      held = { submitter, name: submitter?.name ?? '', value: submitter?.value ?? '' };
      announce('collab.save_waiting', {});
    };
    const releaseSubmit = (): void => {
      const pending = held;
      held = null;
      if (!pending || !form?.isConnected) return;
      const { submitter, name, value } = pending;
      if (submitter?.isConnected && !submitter.disabled && submitter.form === form) {
        form.requestSubmit(submitter);
        return;
      }
      // The host disabled or removed the button meanwhile: its name and value still go.
      let carried: HTMLInputElement | null = null;
      if (name) {
        carried = document.createElement('input');
        carried.type = 'hidden';
        carried.name = name;
        carried.value = value;
        form.append(carried);
      }
      form.requestSubmit();
      // The entries are built by now. If validation or a host handler stopped it, the field must not go with a later save.
      carried?.remove();
    };
    form?.addEventListener('submit', holdSubmit, true);
    // Read-only, a click would leave the focus on the page and keys would reach the host's shortcuts or scroll it. The
    // surface takes the focus and keeps them, except Tab and Escape: nobody is trapped. Browser shortcuts still work.
    surface.setAttribute('tabindex', '-1');
    const noteClick = (): void => {
      clicked = true;
      surface.focus({ preventScroll: true });
    };
    surface.addEventListener('pointerdown', noteClick);
    const keepKey = (event: KeyboardEvent): void => {
      // Browsers do not reliably move backwards out of an element with tabindex -1: move for them. With nothing to move to
      // (first on the page, first in a modal dialog), leave the surface and let the browser go on from there.
      if (event.key === 'Tab' && event.shiftKey && event.type === 'keydown') {
        if (focusPreviousStop(surface)) event.preventDefault();
        else surface.blur();
        return;
      }
      if (event.key === 'Tab' || event.key === 'Escape') return;
      event.stopPropagation();
      if (!event.ctrlKey && !event.metaKey && !event.altKey && !/^F\d+$/.test(event.key)) event.preventDefault();
    };
    const keyEvents = ['keydown', 'keypress', 'keyup'] as const;
    keyEvents.forEach((type) => surface.addEventListener(type, keepKey, true));
    const releaseKeys = (): void => {
      surface.removeEventListener('pointerdown', noteClick);
      keyEvents.forEach((type) => surface.removeEventListener(type, keepKey, true));
    };
    let notice: HTMLElement | null = null;
    // Its own element: later statuses must not clear it.
    const showNotice = (key: string): void => {
      if (!notice) {
        notice = document.createElement('div');
        notice.className = 'nowo-milkdown__notice';
        notice.setAttribute('role', 'alert');
        status.before(notice);
      }
      notice.textContent = t(runtime, key);
    };
    const offerReload = (): void => {
      if (root.querySelector('.nowo-milkdown__reload')) return;
      const reload = document.createElement('button');
      reload.type = 'button';
      reload.className = 'nowo-milkdown__reload';
      reload.textContent = t(runtime, 'collab.reload');
      reload.addEventListener('click', () => reloadModule.page.reload());
      status.after(reload);
    };

    // 1.12: Firefox restores a textarea on reload, so a tab reloaded onto a replaced page would seed its old text into the new
    // log: the seed is what the server sent. A tab that never binds keeps the restored text, as it always did.
    const seed = textarea.defaultValue === '' ? initial : normaliseNewlines(textarea.defaultValue);
    const collaboration = collabModule.startCollaboration(editor, options.collaboration, seed, {
      onStatus: (s) => {
        root.dataset.collab = s;
        if (s === 'online') {
          standalone = false;
          notice?.remove();
          notice = null;
        }
        if (s === 'standalone') {
          standalone = true;
          status.textContent = '';
          showNotice('collab.standalone');
        } else {
          announce(`collab.${s}`, {});
        }
      },
      onReloadPaused: () => {
        // CX-L1: too many resets in a row — stay on the page, offer a manual reload.
        announce('collab.reset_paused', {});
        offerReload();
      },
      onReplaced: () => {
        root.dataset.collab = 'standalone';
        standalone = true;
        status.textContent = '';
        showNotice('collab.replaced');
        offerReload();
      },
      onReady: () => {
        waiting = false;
        builder.setReadonly(options.readonly);
        root.removeAttribute('aria-busy');
        actions.forEach((button) => (button.disabled = false));
        releaseKeys();
        // Not when the person has moved on to another control. Inside the surface counts (a code block is rebuilt at the bind).
        const lost = (element: Element | null): boolean => !element || element === document.body || element === surface;
        const backToEditor = clicked && (lost(document.activeElement) || surface.contains(document.activeElement));
        clicked = false;
        // After the current call: binding reconfigures the view and would drop the focus, the status comes next, and a save
        // must leave from the settled state.
        window.setTimeout(() => {
          surface.removeAttribute('tabindex');
          if (backToEditor && lost(document.activeElement)) focus();
          releaseSubmit();
        }, 0);
      },
      isUntouched: () => getMarkdown() === untouched,
    });
    documentChanged = collaboration.edited;
    provider = collaboration.provider;
    collabReady = collaboration.ready;
    if (commentsModule) yjs = collabModule.yjsAnchors(() => editor.action((ctx) => ctx.get(editorViewCtx).state));
    // 1.2: a save from the live session tells the host so (it keeps the shared log instead of resetting it).
    const live = provider;
    const hidden = (name: string, value: string | null): void => {
      let input = form?.querySelector<HTMLInputElement>(`input[name="${name}"]`) ?? null;
      if (value === null) {
        input?.remove();
        return;
      }
      if (!input) {
        input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        form?.append(input);
      }
      input.value = value;
    };
    const markSession = (): void => {
      live.flush(true);
      const inSession = live.status === 'online' && collaboration.bound();
      hidden(SESSION_FIELD, inSession ? topic : null);
      // Read in the same task as the text the form sends, so the number and the text agree.
      const seq = inSession ? live.includedSeq : null;
      hidden(SESSION_SEQ_FIELD, seq === null ? null : String(seq));
      hidden(SESSION_EPOCH_FIELD, collaboration.bound() ? live.epoch : null);
    };
    form?.addEventListener('submit', markSession, true);
    // 1.5.1: edits waiting in the send window go out when the editor loses focus.
    const flush = (): void => live.flush();
    surface.addEventListener('focusout', flush);
    stopCollaboration = () => {
      form?.removeEventListener('submit', holdSubmit, true);
      surface.removeEventListener('pointerdown', noteClick);
      form?.removeEventListener('submit', markSession, true);
      surface.removeEventListener('focusout', flush);
      collaboration.stop();
    };
  }
  if (collabReady) await collabReady;

  let destroyed = false;
  const comments = commentsModule && commentsHost ? commentsModule.commentsApi(editor, commentsHost, () => threadUi, () => !destroyed) : undefined;
  if (comments && commentsHost?.canCreate) runtime.comment = comments.start;
  // 1.6: the optional thread component (its own chunk), only with host endpoints and a panel.
  let stopThreads = (): void => undefined;
  const commentOptions = options.comments;
  if (comments && commentsModule && commentOptions?.url && commentOptions.panel !== 'none') {
    const url = commentOptions.url;
    const { mountThreadPanel } = await import('./comments/thread-ui');
    const panel = mountThreadPanel({
      root,
      surface,
      options: { ...commentOptions, url },
      runtime,
      api: () => comments,
      announce,
      tops: () => commentsModule.threadTops(editor, surface),
      hubUrl: options.collaboration?.hubUrl ?? null,
    });
    threadUi = { create: (d) => panel.create(d.anchor), open: (id) => panel.open(id), refresh: (ids) => panel.refresh(ids), mount: (el) => panel.mount(el) };
    stopThreads = () => panel.destroy();
  }

  return {
    root,
    textarea,
    options,
    builder,
    provider,
    ...(comments ? { comments } : {}),
    getMarkdown,
    setMarkdown: (markdown: string) => editor.action(replaceAll(normaliseNewlines(markdown))),
    focus,
    destroy: async () => {
      destroyed = true;
      stopThreads();
      unwatch();
      unwatchTopBar();
      stopCollaboration();
      form?.removeEventListener('submit', sync, true);
      form?.removeEventListener('formdata', sync, true);
      label?.removeEventListener('click', focus);
      await builder.destroy();
      root.querySelectorAll('.nowo-milkdown__version, .nowo-milkdown__actions, .nowo-milkdown__surface, .nowo-milkdown__status, .nowo-milkdown__alert, .nowo-milkdown__notice, .nowo-milkdown__reload').forEach((el) => el.remove());
      textarea.hidden = false;
    },
  };
}
