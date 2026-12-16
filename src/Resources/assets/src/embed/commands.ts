/**
 * 1.20 (ME-EMBEDS): inserting an embed — the `/embed` item (a URL prompt) and the paste rule (a pasted URL that a
 * provider reads is inserted as a link, then *Embed* / *Keep as link* is offered; any other URL stays a link).
 */
import type { EditorView } from '@milkdown/kit/prose/view';
import { prepareInsertPoint } from '../commands/insert';
import { chooseEmbed, promptEmbed } from '../ui/embed-dialog';
import type { Runtime } from '../runtime';
import { MAX_URL_LENGTH, findProvider, matchEmbedUrl, type EmbedRef } from './providers';

/** The widget an editor belongs to (the dialogs' parent: they inherit its theme). */
const hostOf = (view: EditorView): HTMLElement => (view.dom.closest('.nowo-milkdown') as HTMLElement | null) ?? document.body;

/**
 * Inserts an embed at the caret: an empty top-level paragraph is replaced, otherwise the embed goes after the block
 * around the caret.
 */
export function insertEmbed(view: EditorView, ref: EmbedRef): boolean {
  const type = view.state.schema.nodes.embed;
  if (!type) return false;
  prepareInsertPoint(view);
  const { $from } = view.state.selection;
  view.dispatch(view.state.tr.replaceWith($from.before(), $from.after(), type.create(ref)).scrollIntoView());
  return true;
}

/**
 * `/embed`: asks for a URL (only one a provider reads is accepted) and inserts the embed.
 */
export async function promptAndInsert(view: EditorView, runtime: Runtime): Promise<boolean> {
  // After the `/` menu has closed and given the focus back to the editor: the dialog takes it from there.
  await new Promise((resolve) => setTimeout(resolve));
  const ref = await promptEmbed(hostOf(view), runtime);
  if (!ref || view.isDestroyed) return false;
  insertEmbed(view, ref);
  view.focus();
  return true;
}

/**
 * Replaces the link inserted by a paste (`from`–`to`, still that URL) with the embed: the whole paragraph when the link
 * is all it holds, else the link goes and the embed follows the paragraph. Nothing changes when the text moved on, or
 * where no block may go.
 */
export function replaceLinkWithEmbed(view: EditorView, from: number, to: number, url: string, ref: EmbedRef): boolean {
  const { doc, schema } = view.state;
  const type = schema.nodes.embed;
  if (!type || to > doc.content.size || doc.textBetween(from, to) !== url) return false;
  const $from = doc.resolve(from);
  const parent = $from.parent;
  const container = $from.node(-1);
  const index = $from.index(-1);
  const tr = view.state.tr;
  if (parent.type.name === 'paragraph' && parent.textContent === url && container.canReplaceWith(index, index + 1, type)) {
    tr.replaceWith($from.before(), $from.after(), type.create(ref));
  } else if (container.canReplaceWith(index + 1, index + 1, type)) {
    tr.delete(from, to);
    const $at = tr.doc.resolve(from);
    tr.insert($at.after($at.depth), type.create(ref));
  } else {
    // Where no block may go (a table cell): the link stays.
    return false;
  }
  view.dispatch(tr.scrollIntoView());
  return true;
}

/**
 * The paste rule: a single https URL that a provider reads, pasted in an editable view, is inserted as a link and the
 * chooser opens; *Embed* turns it into the embed node, *Keep as link* (or `Esc`) leaves the link. Returns false for
 * anything else (the other paste handlers go on).
 *
 * @param runtime - The providers and messages
 */
export function embedPasteHandler(runtime: Runtime): (view: EditorView, event: ClipboardEvent) => boolean {
  return (view, event) => {
    if (!view.editable || runtime.embeds.length === 0) return false;
    const text = (event.clipboardData?.getData('text/plain') ?? '').trim();
    if (text === '' || text.length > MAX_URL_LENGTH || /\s/.test(text)) return false;
    const ref = matchEmbedUrl(runtime.embeds, text);
    const link = view.state.schema.marks.link;
    if (!ref || !link || !view.state.selection.$from.parent.isTextblock) return false;
    event.preventDefault();
    const from = view.state.selection.from;
    view.dispatch(view.state.tr.replaceSelectionWith(view.state.schema.text(text, [link.create({ href: text })]), false).scrollIntoView());
    const provider = findProvider(runtime.embeds, ref.provider)!;
    void chooseEmbed(hostOf(view), runtime, provider).then((embed) => {
      if (view.isDestroyed) return;
      if (embed) replaceLinkWithEmbed(view, from, from + text.length, text, ref);
      view.focus();
    });
    return true;
  };
}
