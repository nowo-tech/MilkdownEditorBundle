/**
 * 1.20 (ME-EMBEDS): the two dialogs of the embed node, native modal `<dialog>` elements (`showModal()`: top layer,
 * focus moved in and returned by the browser, `Esc` closes) inside the widget so they inherit its theme tokens.
 *
 * - {@link chooseEmbed}: after a pasted URL that matches a provider, *Embed* or *Keep as link* (`Esc`: keep the link).
 * - {@link promptEmbed}: the `/embed` item asks for a URL and accepts only one a provider reads.
 *
 * Buttons close the dialog through `<form method="dialog">`; the result comes from the submitter's value (*Cancel* is a
 * plain button, so an empty or invalid URL field never blocks it). Without
 * `showModal()` (old engines) the dialog opens with the `open` attribute and `Esc` is handled here.
 */
import { matchEmbedUrl, type EmbedProvider, type EmbedRef } from '../embed/providers';
import { t, type Runtime } from '../runtime';

let sequence = 0;

type Parts = { dialog: HTMLDialogElement; form: HTMLFormElement; body: HTMLElement; actions: HTMLElement };

function frame(host: HTMLElement, title: string): Parts {
  const id = `nowo-milkdown-embed-dialog-${++sequence}`;
  const dialog = document.createElement('dialog');
  dialog.className = 'nowo-milkdown-embed-dialog';
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  const form = document.createElement('form');
  form.method = 'dialog';
  form.className = 'nowo-milkdown-embed-dialog__form';
  const heading = document.createElement('h1');
  heading.id = `${id}-title`;
  heading.className = 'nowo-milkdown-embed-dialog__title';
  heading.textContent = title;
  const body = document.createElement('div');
  body.className = 'nowo-milkdown-embed-dialog__body';
  const actions = document.createElement('div');
  actions.className = 'nowo-milkdown-embed-dialog__actions';
  form.append(heading, body, actions);
  dialog.append(form);
  host.append(dialog);
  return { dialog, form, body, actions };
}

function button(label: string, value: string, primary: boolean): HTMLButtonElement {
  const el = document.createElement('button');
  el.type = 'submit';
  el.value = value;
  el.className = `nowo-milkdown-embed-dialog__button${primary ? ' nowo-milkdown-embed-dialog__button--primary' : ''}`;
  el.textContent = label;
  return el;
}

/**
 * Opens a dialog and settles once it closes, with the submitter's value ('' when dismissed).
 *
 * @param parts - The dialog
 * @param accept - Called on submit with the value; false keeps the dialog open
 */
function run(parts: Parts, accept: (value: string) => boolean): Promise<string> {
  const { dialog, form } = parts;
  return new Promise((resolve) => {
    // Settling twice (a close event after a button) changes nothing: the promise keeps its first value.
    const finish = (value: string): void => {
      // A no-op when the browser closed it already (Esc, close request).
      dialog.close?.();
      dialog.remove();
      resolve(value);
    };
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = (event.submitter as HTMLButtonElement | null)?.value ?? '';
      if (accept(value)) finish(value);
    });
    dialog.addEventListener('close', () => finish(''));
    // Cancel needs no valid field: a plain button that closes.
    dialog.querySelector<HTMLButtonElement>('button[data-close]')?.addEventListener('click', (event) => {
      event.preventDefault();
      finish((event.currentTarget as HTMLButtonElement).value);
    });
    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish('');
      }
    });
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    dialog.querySelector<HTMLElement>('[autofocus]')!.focus();
  });
}

/**
 * *Embed this link?* — resolves true for *Embed*, false for *Keep as link* or a dismissal.
 *
 * @param host - The widget root
 * @param runtime - Messages
 * @param provider - The provider the URL matched
 */
export async function chooseEmbed(host: HTMLElement, runtime: Runtime, provider: EmbedProvider): Promise<boolean> {
  const parts = frame(host, t(runtime, 'embed.choose'));
  const text = document.createElement('p');
  text.textContent = t(runtime, 'embed.choose_text', { title: provider.title });
  parts.body.append(text);
  const embed = button(t(runtime, 'embed.embed'), 'embed', true);
  embed.autofocus = true;
  parts.actions.append(embed, button(t(runtime, 'embed.keep_link'), 'link', false));
  return (await run(parts, () => true)) === 'embed';
}

/**
 * *Embed content* — a URL field; *Embed* accepts only a URL one of the providers reads (an error says which are
 * accepted). Resolves the embed, or null when cancelled.
 *
 * @param host - The widget root
 * @param runtime - Messages and the providers
 */
export async function promptEmbed(host: HTMLElement, runtime: Runtime): Promise<EmbedRef | null> {
  const parts = frame(host, t(runtime, 'embed.prompt'));
  const id = parts.dialog.getAttribute('aria-labelledby')!.replace(/-title$/, '');
  const label = document.createElement('label');
  label.className = 'nowo-milkdown-embed-dialog__field';
  label.htmlFor = `${id}-url`;
  label.textContent = t(runtime, 'embed.url');
  const input = document.createElement('input');
  input.type = 'url';
  input.id = `${id}-url`;
  input.name = 'url';
  input.required = true;
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.autofocus = true;
  input.setAttribute('inputmode', 'url');
  const error = document.createElement('p');
  error.id = `${id}-error`;
  error.className = 'nowo-milkdown-embed-dialog__error';
  input.setAttribute('aria-describedby', error.id);
  parts.body.append(label, input, error);
  const cancel = button(t(runtime, 'embed.cancel'), 'cancel', false);
  cancel.type = 'button';
  cancel.dataset.close = '';
  parts.actions.append(button(t(runtime, 'embed.insert'), 'embed', true), cancel);
  let found: EmbedRef | null = null;
  input.addEventListener('input', () => {
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  });
  const value = await run(parts, (submitted) => {
    if (submitted !== 'embed') return true;
    found = matchEmbedUrl(runtime.embeds, input.value.trim());
    if (found) return true;
    error.textContent = t(runtime, 'embed.invalid', { providers: runtime.embeds.map((p) => p.title).join(', ') });
    input.setAttribute('aria-invalid', 'true');
    input.focus();
    return false;
  });
  return value === 'embed' ? found : null;
}
