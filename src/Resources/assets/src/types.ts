/**
 * Public option types of the Milkdown editor widget.
 *
 * The Symfony form type renders these options as one JSON document in the widget's
 * `data-nowo-milkdown-options` attribute; {@link readOptions} validates it.
 */

/** Optional editor features (`MilkdownEditorType` option `features`). */
export type Feature =
  | 'toolbar'
  | 'top_bar'
  | 'link_tooltip'
  | 'table'
  | 'code_mirror'
  | 'math'
  | 'mermaid'
  | 'placeholder'
  | 'cursor'
  | 'slash_menu'
  | 'context_menu'
  | 'block_actions'
  | 'block_drag'
  | 'colors'
  | 'markdown_clipboard'
  | 'insert_menu'
  | 'comments'
  | 'version_view'
  | 'heading_ids'
  | 'file_cards'
  | 'image_block'
  | 'insert_button'
  | 'stable_heading_ids'
  | 'link_picker';

export const FEATURES: readonly Feature[] = [
  'toolbar',
  'top_bar',
  'link_tooltip',
  'table',
  'code_mirror',
  'math',
  'mermaid',
  'placeholder',
  'cursor',
  'slash_menu',
  'context_menu',
  'block_actions',
  'block_drag',
  'colors',
  'markdown_clipboard',
  'insert_menu',
  'comments',
  'version_view',
  'heading_ids',
  'file_cards',
  'image_block',
  'insert_button',
  'stable_heading_ids',
  'link_picker',
];

/** Buttons of the action bar (1.8 `action_bar_insert`). */
export type ActionBarInsert = 'file' | 'icon';

/** Upload options (FR-045; 1.8: accepted types per kind). */
export type UploadOptions = {
  url: string;
  csrfToken: string | null;
  maxSize: number;
  /** Every accepted type (the file picker's `accept` and the check before a request); empty: any. */
  accept: string[];
  /** 1.8: types expected to come back as images / as attachments (only when the host splits them). */
  acceptImages?: string[];
  acceptFiles?: string[];
  /** 1.9 (ME-5): host references the answer may give instead of a URL (`host-file:<id>`), from `hostSchemes`. */
  hostSchemes?: import('./host').HostSchemes;
};

/** Suggestion triggers of the FR-075 dialect: `@` mentions, `[[` page links, `:` icons and emoji. */
export type Trigger = '@' | '[[' | ':';

/** One candidate returned by a suggestion URL (`GET <url>?q=<query>`, JSON array, at most 10 used). */
export type Candidate = {
  /** Page UUID (`[[`), user handle (`@`) or icon name (`:`, `tabler-<name>` or an emoji character). */
  id: string;
  /** Visible label (page title, user name, icon name). */
  label: string;
  /** Secondary text (space, e-mail, category). */
  hint?: string;
  /** Page URL, used for the chip link before the title resolver answers. */
  url?: string;
};

/** Collaboration options (FR-076): Yjs over Mercure; the host checks edit rights before it renders them. */
export type CollaborationOptions = {
  /** Base URL of the host's collaboration endpoints (`/token`, `/state`, `/update`, `/awareness`). */
  url: string;
  /** Mercure hub URL (same origin, subscriber JWT in the `mercureAuthorization` cookie). */
  hubUrl: string;
  /** Private Mercure topic of the document. */
  topic: string;
  /** Name and colour shown with this user's cursor. */
  user: { name: string; color: string };
  /** 1.5.1: coalescing window of document updates (ms, default 200) and presence throttle (ms, default 750). */
  updateDelay?: number;
  awarenessDelay?: number;
  /** 1.5.1 (DS-I1): largest merged update per POST, raw Yjs bytes (default 256 KiB, the host's limit). */
  maxUpdateBytes?: number;
  /** 1.10: how long the editor waits for the shared document before it offers editing without it (ms, default 5000). */
  connectTimeout?: number;
};

export type Theme = 'light' | 'dark' | 'auto';

/** `version_view` banner (1.6): label text, and whether *Restore* / *Copy to new page* exist. */
export type VersionOptions = { label: string; restore: boolean; copy: boolean };

/** `comments` options (1.6, contract section 1). */
export type CommentsOptions = {
  /** Base of the host endpoints of the thread component; null: hooks only. */
  url: string | null;
  csrfToken: string | null;
  canCreate: boolean;
  /** `container` (1.6, drawer): the component renders into `container` (or `comments.mount(el)`), with no chrome of its own. */
  panel: 'margin' | 'sidebar' | 'container' | 'none';
  /** CSS selector of the host container for `panel: 'container'`. */
  container: string | null;
  /** Private Mercure topic with thread ids (live updates), or null. */
  topic: string | null;
};

/** Translated UI strings; every key has an English default in {@link DEFAULT_MESSAGES}. */
export type Messages = Record<string, string>;

export type EditorOptions = {
  features: Feature[];
  theme: Theme;
  placeholder: string;
  /** Accessible name of the editable (the form label). */
  label: string;
  minHeight: string;
  readonly: boolean;
  suggestions: Partial<Record<Trigger, string>>;
  linkTitleUrl: string | null;
  iconSpriteUrl: string | null;
  icons: string[];
  /** 1.7 `icon_catalog`: the bundled Tabler outline catalog (sprite shards under `icons/` next to the module). */
  iconCatalog: boolean;
  /** 1.7 `toolbar_icons` / `menu_icons`: decorative glyphs before action-bar and menu labels (default true). */
  toolbarIcons: boolean;
  menuIcons: boolean;
  upload: UploadOptions | null;
  /** 1.8 (ME-2) `action_bar_insert`: the action-bar buttons shown (default both; `[]` hides the bar's insert buttons). */
  actionBarInsert: ActionBarInsert[];
  /** 1.9 (ME-5): host references (`markdown.host_schemes`): scheme → URL templates with `{id}`. */
  hostSchemes: import('./host').HostSchemes;
  /**
   * 1.13: `markdown.host_url_patterns` — `{pattern, scheme, url}` entries that make plain URLs host references. Read only
   * from the page configuration block (or a host's own `createEditor()` call), never from a widget's JSON.
   */
  hostUrlPatterns?: unknown;
  /** 1.13 `markdown.host_url_hosts`: hosts whose absolute URLs the patterns read as their path (the page's host always counts). */
  hostUrlHosts?: unknown;
  /** 1.9 (ME-6): extra `sandbox` tokens of file preview frames (`markdown.file_preview_sandbox`). */
  previewSandbox: string;
  /** 1.9: previews one editor shows (`markdown.max_references`); other files are cards (audit GX-L1). */
  maxPreviews: number;
  /**
   * 1.16 (spec 212 B) `markdown.file_preview_written_urls`: cards matching a `url: 'written'` pattern also preview the
   * scheme's `preview` template URL (never the written URL). Page configuration block or `createEditor()` only.
   */
  previewWrittenUrls?: boolean;
  /** 1.16 (spec 212 B) `markdown.file_preview_types`: MIME types, `family/*` and `.ext` the host can preview (empty: any). */
  previewTypes?: unknown;
  collaboration: CollaborationOptions | null;
  /** Colours the editor offers (`markdown.mark_colors`, 1.4); empty: the whole palette. */
  colors: string[];
  /** Mention chips show `@handle` (default) or the person's name (1.2.1). */
  mentionDisplay: 'handle' | 'name';
  /** `GET url?handles=a,b` → `[{handle, name}]` for `mentionDisplay: 'name'` (1.2.1). */
  userTitleUrl: string | null;
  /** `comments` options (1.6); null when the feature is off. */
  comments: CommentsOptions | null;
  /** `version_view` banner (1.6); null when the feature is off. */
  version: VersionOptions | null;
  /** 1.18 `link_picker`: sections URL template with `{id}` (same origin); null: no section step. */
  linkSections: string | null;
  /** 1.18 `link_picker`: schemes an external link may use (`http`, `https`, `mailto`, narrowed by the field). */
  linkSchemes: string[];
  nonce: string;
  messages: Messages;
  /**
   * 1.20 (ME-EMBEDS) `embeds.providers`: `{name, match, id, template, aspect, title}` entries (or `{providers: [...]}`).
   * Read from the widget's nonce'd `script[data-nowo-milkdown-embeds]` (never from the widget's JSON attribute), or
   * passed by a host's own `createEditor()` call.
   */
  embeds?: unknown;
};
