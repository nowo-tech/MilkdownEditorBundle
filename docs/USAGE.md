# Usage

## Table of contents

- [The form field](#the-form-field)
- [Markdown dialect](#markdown-dialect)
- [Suggestions](#suggestions)
- [Page titles per viewer](#page-titles-per-viewer)
- [Uploads](#uploads)
- [Host references](#host-references)
  - [Plain URLs and the render context (1.13)](#plain-urls-and-the-render-context-113)
- [Images](#images)
- [File views and previews](#file-views-and-previews)
  - [Previews](#previews)
- [Collaboration](#collaboration)
- [Rendering Markdown in PHP](#rendering-markdown-in-php)
  - [Read-only parity (1.17)](#read-only-parity-117)
- [Using it from a DDD / hexagonal application](#using-it-from-a-ddd--hexagonal-application)
- [Rendering Mermaid and math on read pages](#rendering-mermaid-and-math-on-read-pages)
- [JavaScript API and Stimulus](#javascript-api-and-stimulus)
- [Context menu](#context-menu)
- [Markdown clipboard](#markdown-clipboard)
- [Block actions and colours](#block-actions-and-colours)
- [Icons and the icon picker](#icons-and-the-icon-picker)
- [Comments](#comments)
- [Version view and diff](#version-view-and-diff)
- [Heading ids](#heading-ids)
  - [Explicit and stable ids (1.18)](#explicit-and-stable-ids-118)
  - [Section links in the read view (1.18)](#section-links-in-the-read-view-118)
- [Link picker (1.18)](#link-picker-118)
- [Embeds (1.20)](#embeds-120)
- [Keyboard and accessibility](#keyboard-and-accessibility)
- [Forms in Twig](#forms-in-twig)
- [Overriding templates](#overriding-templates)
- [Overriding translations](#overriding-translations)
- [Browser console](#browser-console)

## The form field

```php
use Nowo\MilkdownEditorBundle\Form\MilkdownEditorType;

$builder->add('body', MilkdownEditorType::class, [
    'label'   => 'Content',
    'profile' => 'wiki',
]);
```

The field's value is Markdown (`\n` line endings). The rendered widget is the field's `<textarea>` inside a
`div.nowo-milkdown[data-nowo-milkdown-options]`; without JavaScript users edit the Markdown in the textarea. The
editor writes back to the textarea on every change and before the form submits. The field's label names the editor
(`aria-labelledby`).

With symfony/validator installed the field gets a `Length` constraint of `max_length` **bytes** (default: the
renderer's `markdown.max_input_length`, 100 000), added to your own `constraints`, so a document the renderer would
show as plain text is rejected when it is saved. `'max_length' => null` removes it; raise
`nowo_milkdown_editor.markdown.max_input_length` for longer documents (see
[CONFIGURATION](CONFIGURATION.md#renderer-limits)).

## Markdown dialect

| Syntax | Meaning |
|--------|---------|
| `[[wiki:<uuid>]]`, `[[wiki:<uuid>#anchor]]` | Link to a page by id; shown with its current title, or *Content not visible* |
| `@handle` | Mention (needs start of text, a space or `(` before it — never inside an e-mail) |
| `:tabler-<name>:` | Icon from the sprite when the name is allowlisted (or in the catalog with `icon_catalog`), text otherwise |
| `:::callout{type=info\|success\|warning\|danger}` … `:::` | Callout |
| `:::callout{icon="bulb" type=…}`, `:::callout{icon="💡" type=…}` | Callout with an icon: a Tabler name or an emoji (1.7) |
| `:::details{summary="…"}` … `:::` | Collapsible section |
| `::: {align=center}` … `:::` | Alignment (`left`, `center`, `right`) |
| `:mark[text]{color=green}` | Highlight (colour tokens from `markdown.mark_colors`) |
| `::name{key=value}` | Leaf directive for host blocks (e.g. `::beacon{type=issue id=…}`) |
| `$tex$`, `$$` … `$$` | Math (feature `math`) |
| ```` ```mermaid ```` | Diagram (feature `mermaid`) |

Emoji are plain Unicode text. Unknown directives are kept as they are. A container nested in another uses more
colons on the outer one (`::::callout` … `::::`).

## Suggestions

```php
'suggestions' => [
    '[[' => '/api/pages',   // pages the author may read
    '@'  => '/api/users',   // people who may read the document
    ':'  => '/api/icons',   // optional: without it, the allowlisted icons and a built-in emoji list are offered
],
```

The editor calls `GET <url>?q=<query>` (debounced, cancelled when the query changes) and expects a JSON array of at
most 10 candidates:

```json
[{"id": "0b6f4f0e-3c55-4d0a-9a43-1f7a2c9e8d10", "label": "Installation guide", "hint": "Docs", "url": "/wiki/install"}]
```

`id` is the page UUID (`[[`), the handle (`@`), or `tabler-<name>` / an emoji (`:`). Rows with an invalid id are
dropped. Keys: **Up / Down** move, **Enter / Tab** insert, **Escape** closes. The `/` menu (feature `slash_menu`)
offers headings, lists, task lists, quote, code, table, divider, callout, details, Mermaid, math and the other
triggers.

Candidate endpoints must check permissions themselves (only pages the author may read, only people who may read the
document) and rate-limit.

## Page titles per viewer

```php
'link_title_url' => '/api/pages/titles',
```

Chips call `GET <url>?ids=<id>,<id>` once per batch (at most 50 ids) and expect
`[{"id": "…", "title": "…", "url": "/…", "visible": true}]`. Ids missing from the answer, or with `visible: false`,
show *Content not visible* and no link. URLs other than relative or http(s) are dropped.

## Uploads

```php
'upload_url'           => $this->generateUrl('app_upload'),
'upload_csrf_token'    => $csrfTokenManager->getToken('upload')->getValue(),
'upload_max_size'      => 5 * 1024 * 1024,
'upload_accept'        => ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
// 1.8: other files as attachments (file cards with the `file_cards` feature, links otherwise)
'upload_accept_files'  => ['application/pdf', 'text/csv', '.csv', '.docx', '.xlsx', 'application/zip'],
// 1.8: hide the action bar's Insert file / Insert icon (drop, paste, /file, /icon and *Insert* stay)
'action_bar_insert'    => [],
```

Dropped, pasted or picked files (*Insert file*, `/file`, *Insert → Image or file…*) are POSTed one by one as multipart
field `file` with the token in the `X-CSRF-Token` header. Since 1.8 several files can be dropped or pasted at once:
each gets a placeholder with its progress at the drop point and they land in drop order; a failed file leaves a
dismissible notice in its place. A clipboard with files and no HTML (a screenshot) uploads like a drop; HTML with
files (Word, Excel) keeps the normal paste. On a read-only editor or a field without `upload_url` a drop inserts
nothing and the status region says uploads are off.

Answer (1.8) with:

```json
{"url": "/files/9b1c…", "name": "Q3 report.pdf", "size": 1258291, "type": "application/pdf", "kind": "file"}
```

- `kind` (`image` or `file`) is **decided by the server** from the bytes it sniffed; the editor never overrides it.
  Older answers keep working: `{"url": …, "name": …, "image": true, "alt": …}` (`image` flag) and `{"url": …}` (the
  browser's guess from the file type and the per-kind lists).
- `image` → `![alt](url)` (`alt` from the answer, else the name without extension).
- `file` → with the `file_cards` feature a **file card** `::file[Q3 report.pdf]{href="/files/9b1c…" size="1258291"
  type="application/pdf"}` (badge by type, name, size; the PHP renderer draws the same card, `.nowo-md-file`), without
  it a link `[name](url)`.
- `size` (bytes, integer) and `type` (MIME) are optional: invalid values fall back to the file's own; `name` is cleaned
  (control and bidi characters, brackets) and cut at 200 characters.
- HTTP 413 shows *too large*, 415 *not an allowed file type*; other errors *could not be uploaded*.

`upload_accept` filters files before any request (the file picker's `accept` too). With `upload_accept_images` /
`upload_accept_files` the accepted types are their union (images default to `upload_accept`; `upload_accept_files`
alone accepts only those files, an empty list never means "any type" here); the lists also guide the browser's guess
for hosts whose answer has no `kind`.

**The demo endpoint is DEMO ONLY** (`demo/symfony8/src/Controller/DemoController.php`): it shows the contract and the
server-side kind, not a production upload service. A real endpoint also needs:

- **authentication and authorisation**: the user may edit the object the field belongs to (CSRF only proves the
  request came from your form);
- **a quota and a rate limit** per user (and a retention or cleanup policy, e.g. with WikiBundle's
  `nowo_wiki.page.files_purged`);
- **serving headers** on every stored file: `X-Content-Type-Options: nosniff`, `Content-Disposition: attachment` for
  anything that is not a raster image, `Content-Security-Policy: sandbox` (the demo serves its files this way through
  a controller, from outside `public/`);
- preferably a **separate, cookie-less origin** for the files.

The browser checks are a convenience only: a direct POST skips them. The endpoint must validate the token and the
size again, detect the type from the content (do not trust the client's type or name) and **never accept
`image/svg+xml` or HTML** (`image/*` includes SVG, which can carry script). Serve stored files with
`X-Content-Type-Options: nosniff`, `Content-Disposition: attachment` for non-images and
`Content-Security-Policy: sandbox`, or from a separate cookie-less origin (see
[SECURITY](SECURITY.md#permissions)).

## Host references

A host can store references instead of URLs: `![Plan](app-file:9b1c…)`, `[Plan](app-file:9b1c…)`,
`::file[Plan.pdf]{href="app-file:9b1c…"}`. Declare the scheme ([configuration](CONFIGURATION.md#host-references)); the
editor and the renderer build the URLs from the same templates, so images preview everywhere. An upload endpoint may
answer `{"url": "app-file:9b1c…"}`: the reference is what gets stored.

An id is 1–200 characters of `[A-Za-z0-9._~-]` without a leading dot. Anything else with that scheme is inert: no request and
no link. With the default resolvers every valid reference gets a URL, so **your endpoint must check the viewer**. To
check in PHP, in one batch per document, and to give per-viewer URLs or sizes:

```php
use Nowo\MilkdownEditorBundle\Markdown\Resolver\HostFileResolverInterface;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\ResolvedFile;

final class AppFileResolver implements HostFileResolverInterface
{
    /** @param list<string> $references `scheme:id`, at most `max_references` */
    public function resolveFiles(array $references): array
    {
        $out = [];
        foreach ($this->files->readableBy($this->viewer(), $references) as $reference => $file) {
            $out[$reference] = new ResolvedFile('/files/' . $file->id, $file->thumbnailUrl, $file->width, $file->height);
        }

        return $out; // missing = not visible
    }
}
```

```yaml
# config/services.yaml
Nowo\MilkdownEditorBundle\Markdown\Resolver\HostFileResolverInterface: '@App\Markdown\AppFileResolver'
```

`resolveFiles()` runs once per document, and a rendered diff (`nowo_milkdown_diff()`) renders block by block: expect one
call per side of each changed block there. `ResolvedFile` may also carry the real `name` and `type`: a reference has no
extension, so otherwise the author's label and `type` decide what a card shows.

A reference missing from the answer, a resolver that throws (logged, without document content) or a URL that is not
relative or http(s): images and file cards render *Content not visible*, without their name or caption; links keep their text
without a target. Hosts mounting editors from JavaScript pass `hostSchemes` to `createEditor()`; auto-mounted editors take
it only from the page's data block, never from a widget's `data-*` JSON. The resolver must be safe for worker mode like every other (no per-request state in properties
without `ResetInterface`). In the editor, the browser requests the templates: an image that fails to load shows *Image
not available*.

### Plain URLs and the render context (1.13)

Content written before a scheme existed can stay as it is: `host_url_patterns`
([configuration](CONFIGURATION.md#plain-urls-as-host-references-113)) makes `/files/<uuid>/original` the reference
`app-file:<uuid>`, so it is resolved in the same batch, and a file the resolver leaves out renders *Content not visible*
without its URL, alt text or name (links included). With `url: written` the URL of a visible file is kept exactly as written.

A resolver that must know what is being rendered (a wiki space, the reach of an API token) implements the sub-interface
and gets the host's context object:

```php
use Nowo\MilkdownEditorBundle\Markdown\Resolver\ContextualHostFileResolverInterface;

final class AppFileResolver implements ContextualHostFileResolverInterface
{
    public function resolveFiles(array $references): array
    {
        return $this->resolveFilesInContext($references, null);
    }

    public function resolveFilesInContext(array $references, ?object $context): array
    {
        // e.g. drop files whose space the context does not reach
    }
}
```

```yaml
# config/services.yaml: the render's context (reset between requests in worker mode)
Nowo\MilkdownEditorBundle\Markdown\Resolver\RenderContextProviderInterface: '@App\Markdown\RenderContext'
```

## Images

With the `image_block` feature and `markdown.image_block: true`:
`![alt](src "caption"){width=50% align=center}`. The title is the caption. Width is `25%`, `50%`, `75%`, `100%` or `<n>px`
(16–2000); align is `left`, `center` or `right`. Only a block with these keys and valid values, on one line, counts,
directly after the image; anything else stays text. Without the feature the block is text in the editor too. A paragraph holding only an image renders as
`<figure class="nowo-md-figure nowo-md-figure--center nowo-md-figure--w50">` with a `<figcaption>`; an image inside a
sentence stays inline, where only a px width applies. Widths and alignment are classes (or the `width` HTML attribute),
never a `style`.

Clicking an image shows a toolbar (alternative text, caption, width, alignment). From the keyboard: *Edit image…* in the
block menu or the context menu (Shift+F10) moves the focus to it, Tab moves through it and Escape returns to the text.

## File views and previews

`::file[name]{href="…" view="…" height="…"}`, with the `file_cards` feature in the editor and always on read pages:

| `view` | Shows |
|---|---|
| `link` | A plain link with the name |
| `icon` | A link with the file-type icon (PDF, Word, Excel, PowerPoint, CSV, text, archive, image, audio, video, code, generic) |
| `card` | The file card (badge, name, size): the default, also for unknown values |
| `preview` | The card with *Open* and *Download* over a sandboxed preview; `height` in px from 160 to 1200 (default 480) |

*View* and *Preview height* are in the block menu and the context menu of the selected file; `/` offers *File as a link…*,
*File as a link with icon…* and *File with preview…*.

### Previews

The bundle never fetches or parses files: a preview is a page of yours, from the scheme's `preview` template or from a
`FilePreviewResolverInterface` (which also says per file whether a preview exists and the viewer may see it; a file it
leaves out shows its card). Plain URLs have no preview by default. In the editor only the template is used, and your
endpoint answers for the viewer. Frames load when they come near the viewport, and one editor shows at most
`max_references` distinct previews (the other files are cards).

1.16 (spec 212 block B): a card whose `href` matches a `host_url_patterns` entry with `url: written` has no preview in
the editor unless `markdown.file_preview_written_urls: true`; then it frames the `preview` template of the pattern's
scheme with the matched id — never the URL the author wrote — and so does the default `TemplateFilePreviewResolver`.
`markdown.file_preview_types` lists what your endpoint can draw (`[text/csv, text/*, .md]`; empty: anything): any other
card stays a card in the editor and in the default resolver, so a type you cannot preview is not framed as an empty
page. The link's extension (else the name's) or the card's MIME type decides; your endpoint remains the authority. A
host `FilePreviewResolverInterface` decides both on the read side.

The endpoint must send:

- `Content-Security-Policy: sandbox; default-src 'none'; frame-ancestors 'self'` (add what the page needs, e.g. `style-src`);
- `X-Content-Type-Options: nosniff`, the real `Content-Type`, and `Content-Disposition: inline`;
- only an escaped or sanitized rendering of the file, never the upload as your origin's HTML or SVG; and a 404 for types it
  cannot preview or files the viewer may not read.

The page that embeds it needs `frame-src` to allow that origin. The frame's `sandbox` is empty by default (no scripts, an
opaque origin). A browser's built-in PDF viewer does not run in a sandboxed frame; add tokens with
`markdown.file_preview_sandbox` only for a preview origin you trust, and prefer rendering PDFs to images or HTML in that
case. `allow-scripts` is refused together with `allow-same-origin` or `allow-popups-to-escape-sandbox`.

## Collaboration

```php
'collaboration' => [
    'url'     => '/wiki/pages/'.$page->getId().'/collab',   // POST /token, GET /state, POST /update, POST /awareness
    'hub_url' => '/.well-known/mercure',
    'topic'   => 'https://example.com/wiki/pages/'.$page->getId().'/collab',
    'user'    => ['name' => $user->getName(), 'color' => '#1f6f54'],
],
```

The browser subscribes to the private topic with the `mercureAuthorization` cookie your `POST <url>/token` sets
after checking edit rights; updates are sent to your endpoints, which apply them to the stored Yjs state and publish
them. `GET <url>/state` answers `{"state": "<base64 Yjs update>", "seed": true|false}`; the client told to seed fills
an empty document from the field's Markdown. The client that saves still submits Markdown (the server never reads Y
state). Readers without edit rights must not get the options at all.

**Connecting, and when it fails (1.10).** Nothing is lost while the shared document is on its way:

| `data-collab` | Editor | A save |
| --- | --- | --- |
| `connecting` (first time) | Shows the field's content, read-only; `aria-busy="true"`; the action buttons are disabled | Waits, says so, and goes on by itself when the wait ends (at most `connect_timeout_ms`) |
| `online` | Bound to the shared document, editable | Writes the document; carries `_nowo_milkdown_collab` |
| `offline`, `connecting` (after being online) | Still bound, editable; edits are kept and sent when the connection returns | Writes the document; no session field |
| `standalone` | Not bound: edits the field's content, and an alert (`.nowo-milkdown__notice`) says so | Writes the edited text, or the field's exact bytes if untouched; no session field |
| `reset` | Reloading with the new content | As `online` |

The wait ends at the bind or after `connect_timeout_ms` (0–60000, default **5000**). A token or state answering 401, 403 or
404, a 2xx state that is not JSON or has no `state` or `updates`, or a corrupt log goes `standalone` at once. A 429 (honouring
`Retry-After`), a 5xx or a hub error is retried during the wait, and afterwards while the content is untouched. Keys pressed
in the editor while it waits stay there; Tab and Escape pass. A client not in the session stops on those refusals; a bound
editor shows `offline`, keeps its text and retries, backing off to every 30 s, so its save can rejoin the session. Without a usable answer the editor never binds an empty document over a non-empty field.

**A save while `offline`** goes without a session and with no warning, as it has since 1.2, so a host with a shared log treats it
as a save outside the session, the same as a standalone one (WikiBundle: `replaced()`, the log is dropped).

**Why a save waits instead of leaving at once.** It would keep the field either way, but a save outside the session makes
a host with a shared log drop it (see below), taking the unsaved work of anyone editing live. Waiting a bounded time
lets the save join the session in the normal case. It can never hang: the deadline ends the wait, and then the save
goes on with the field's value.

**A standalone editor that connects late** binds only while the content is untouched (it then shows the shared document).
The first edit ends the session for that page view: nothing replaces their text, nothing is sent, and the form saves it like
any save outside a session. Until a client joins, it posts no presence and no compaction. They rejoin by reloading after saving.

**An empty state.** `state` empty and `seed` not true, with a non-empty field, means another client holds the seed (or it
has gone): the editor waits for the content instead of showing nothing, within the same deadline, and asks again every 31 s
(`POST token`, the hub connection, `GET state`; not while the tab is hidden) so that a stale claim can be taken over. The same goes for a log whose text was deleted. Tell exactly one client
to seed: two clients told to seed at once duplicate the content, because Yjs merges both.

```php
'collaboration' => [/* … */, 'connect_timeout_ms' => 5000],
```

**Request rate (1.5.1).** Local edits are merged (`Y.mergeUpdates`) and posted at most once per **200 ms**
(`update_delay_ms`, 0–2000), one request at a time so their order is kept; presence is posted at most once per
**750 ms** (`awareness_delay_ms`, 0–5000, trailing edge). Pending edits are sent at once when the editor loses focus,
on form submit, when the tab is hidden or closed (`keepalive`) and on destroy. A typist at 15 keys/s therefore costs
about 6 requests/s (5 updates + 1–2 presence) instead of 30. Answer **429** with `Retry-After` when a limiter trips:
the client keeps the merged edits, waits at least its exponential backoff (1 s doubling up to 30 s) or a longer
`Retry-After` (seconds or a date, honoured between 1 and 60 s), retries and stays online. One POST never carries more
than `max_update_bytes` (default 256 KiB of Yjs data; set it to your endpoint's limit): a larger backlog is split. **Use separate limiters** for `/update` and `/awareness` (and `/token`, `/state`), sized
for these windows (e.g. 600/min per user and page for updates, 120/min for presence).

```php
'collaboration' => [/* … */, 'update_delay_ms' => 200, 'awareness_delay_ms' => 750, 'max_update_bytes' => 262144],
```

**State as a log (1.2).** A host that cannot merge Yjs updates on the server (PHP) may answer `GET <url>/state` with
the stored log instead of one merged update: `{"state": "<base64 snapshot or empty>", "updates": ["<base64>", …],
"seq": 128, "compact": true, "seed": false}`. The client applies `state` then every update in order (Yjs updates are
idempotent). With `compact: true` and an integer `seq` it then posts `POST <url>/compact` with
`{"c": clientId, "d": "<base64 full state>", "s": seq}`: the host may replace the log entries up to `seq` with that
snapshot (the client has applied all of them). The endpoint follows the same rules as `/update` (edit rights, JSON,
`Origin`, size and rate limits); a failed compaction changes nothing. Hosts that answer only `state` are unaffected.

**Saves from the live session (1.2).** When the session is online, the client adds a hidden
`_nowo_milkdown_collab` field (the topic) to the form on submit; an offline editor does not. A host can keep its log for
such saves and reset it for any other save.

**What a session save's text includes (1.11).** Next to it, when the state gave a `seq`, the client adds
`_nowo_milkdown_collab_seq`: every update of the log up to that number is in the text it sends. An update stored while the
save is in flight is not. A host that counts updates as saved should record `max(saved, min(field, last))`, and fall back to
what it did before when the field is missing or is not a whole number. A forged number gains nothing: lower only asks more,
and the `min` stops higher.

The number is a lower bound. To keep it close, a host may give each stored update's number and the one before it, in the log
of that document: `{"t": "u", "c": …, "d": …, "s": 41, "p": 37}` on the hub (the client's own echo counts too), and
`{"s": 41, "p": 37}` as a JSON answer to `POST <url>/update`. The numbers must grow; they need not be consecutive. An update
counts only once the one named by `p` does, so one that arrives late or never holds the number back. A host that sends neither
gets the number of the last state read: the client's later typing then reads as unsaved, which errs towards asking.

| Client | Host | Result |
| --- | --- | --- |
| ≥ 1.11 | Reads the field | Only what the text includes counts as saved |
| ≥ 1.11 | Ignores the field | As before: the field is one more POST key, outside the form's name |
| < 1.11 | Reads the field | No field: as before. Clients ignore `s`, `p` and the answer's body |

**Which log (1.12).** A host that replaces its log (a restore, a save outside the session, a purge) should name each log with
an **epoch**, an opaque string that every reset changes. A client that was away when the log was dropped otherwise posts its old
document into the new one on reconnect, and the next session save makes that text current.

| Where | Format | Host's rule |
| --- | --- | --- |
| `GET state` | `{"epoch": "ab12…", …}` | Names the current log |
| `POST token`, `GET state`, from a client already on a log | Header `X-Nowo-Collab-Epoch: ab12…` | Different from the current one: **do not give this client the seed**. It is about to find out it is on an old log, and would hold the seed for nobody |
| `POST update`, `POST compact`, `POST corrupt` | `{"e": "ab12…", …}` | Different from the current one: answer 409 `{"error": "log_epoch"}`, under the same lock as the write. Missing: as before |
| Hub `u` messages, `r` messages | `"e": "ab12…"` | Optional. The epoch of that update; of the new log for `r` |
| The page form, from an editor that was bound | `_nowo_milkdown_collab_epoch` | Different from the current one: **ask**, whatever the log holds (answer the conflict, write nothing). Missing: as before |

On a different epoch the client applies nothing and posts nothing. With nothing of the person's in the tab it reloads onto the new
text. If the person wrote here, the tab stays with the text: `data-collab="standalone"`, an alert that the page was replaced and
that the text is not saved, a **Reload** button that discards it, and a save that sends the old epoch, so the host asks before it
replaces the page. A message from another log is not applied; the client reads the state to tell a late message from a missed
reset. A host without an epoch, or a client before 1.12, behaves as before.

**Time limits (1.11).** The token, opening the hub and the state each get 20 s. A step that takes longer is aborted and retried
like an outage, so a request that never answers no longer holds the connection for good. `POST update` and `POST compact` get
20 s too (1.12): a hung update goes offline and reconnects, which sends what is missing.

**One seeding tab (1.2).** Token and state requests carry `X-Nowo-Collab-Client` (the tab's Yjs client id) so the
host can tell two tabs of the same user apart when it decides who seeds.

**Corrupt state (1.2).** When the state or an update cannot be applied, the client posts once
`POST <url>/corrupt` (`{"c": clientId, "s": seq}`, the `seq` of the state answer) and stays offline. The host may drop
the log and publish the reset below (it should cap such resets); the client never retries, so nothing loops.

**Reset (1.2).** When the host replaces the document outside the session (a restore, an import, a conversion) it
drops its log and publishes `{"t": "r"}` on the topic: every editor stops its session (no more posts, no reconnect),
announces `collab.reset` and reloads the page after 1.5 s, so it shows the replaced content. Edits typed after the
reset are not sent. Automatic reloads are capped at 3 per topic per 5 minutes (sessionStorage); beyond that the
editor stays on the page, announces `collab.reset_paused` and shows a **Reload** button. Malformed hub messages and
broken presence updates are ignored. The collaboration requests are JSON POSTs with
the session cookie: require `Content-Type: application/json` and check the `Origin` header (or SameSite cookies) on
those endpoints.

## Rendering Markdown in PHP

```twig
{{ page.body|milkdown_markdown }}
```

```php
use Nowo\MilkdownEditorBundle\Markdown\MarkdownRendererInterface;

public function __construct(private MarkdownRendererInterface $markdown) {}
$html = $this->markdown->render($page->getBody());
```

Implement and alias the resolvers. They get every distinct page id / handle of a document in one call (at most
`markdown.max_references`, 500 by default) — chunk your queries if your storage needs it:

```php
use Nowo\MilkdownEditorBundle\Markdown\Resolver\{PageResolverInterface, ResolvedPage};

final class WikiPageResolver implements PageResolverInterface
{
    public function resolvePages(array $ids): array   // one call per document
    {
        $out = [];
        foreach ($this->pages->findReadableByIds($ids, $this->security->getUser()) as $page) {
            $out[$page->getId()] = new ResolvedPage($page->getTitle(), $this->urls->generate('wiki_page', ['slug' => $page->getSlug()]));
        }

        return $out;
    }
}
```

```yaml
services:
    Nowo\MilkdownEditorBundle\Markdown\Resolver\PageResolverInterface: '@App\Wiki\WikiPageResolver'
    Nowo\MilkdownEditorBundle\Markdown\Resolver\UserResolverInterface: '@App\Wiki\MentionResolver'
```

Leaf directives (`::beacon{type=issue id=…}`) are rendered by autoconfigured `DirectiveRendererInterface` services:
`supports()`, `prepare()` (every node of a document, for one query per type) and `render()` (escape everything).
Unknown leaf directives render as an empty placeholder `div`.

Raw HTML is escaped (or stripped), unsafe link schemes are dropped and remote images become links unless
`allow_remote_images` is on. Documents over `max_input_length` bytes or with more than `max_inline_markers` inline
delimiters render as escaped plain text (a parser-cost bound, see [SECURITY](SECURITY.md#parser-cost)). A resolver that throws is logged (`warning`, no content) and its references render as
not visible.

### Read-only parity (1.17)

The server render and the read-only editor draw task lists and callouts with the same markup and classes, so a host
can show the server body first and swap in the read-only editor without anything moving (WikiBundle
`read_view.seamless_swap`).

| Block | Server render and read-only editor |
|---|---|
| Task item | `li.nowo-milkdown-task[data-checked="true\|false"]` > `input.nowo-milkdown-task__box[type=checkbox][disabled]` (+ `checked`, `aria-label`) + `div.nowo-milkdown-task__content` |
| Callout | `div.nowo-md-callout.nowo-md-callout--<info\|success\|warning\|danger>[role=note]`; with an icon also `.nowo-md-callout--icon`, the icon `.nowo-md-callout__icon` (emoji: `.nowo-md-callout__emoji[data-emoji]`) and the content in `.nowo-md-callout__body` |

The editor keeps its own classes on top (`.nowo-milkdown-directive--callout`, `data-item-type="task"`), and has no
header controls while read-only. A host sanitiser keeps `<input>` with exactly
`TaskMarkerRenderer::CHECKBOX_ATTRIBUTES` (`type="checkbox"`, `class`, `disabled`, `checked`, `aria-label`).

## Using it from a DDD / hexagonal application

The bundle is a **presentation** component (form field, Twig) with a stateless Markdown renderer. It has no
entities, no Doctrine mapping and no PHP events, and it stores nothing: uploads, collaboration and comments go to
endpoints you own. The domain keeps a Markdown string.

- **Store Markdown as a plain string** in your aggregate (or a `MarkdownBody` value object of your own); the form field
  submits a string with normalised line endings.
- **Implement the resolvers as infrastructure adapters** over your application's read side. They get ids and return
  bundle DTOs, so the domain never sees the bundle:

```php
namespace App\Infrastructure\Markdown;

use App\Application\Wiki\ReadablePages;   // your query port
use Nowo\MilkdownEditorBundle\Markdown\Resolver\PageResolverInterface;
use Nowo\MilkdownEditorBundle\Markdown\Resolver\ResolvedPage;

final class WikiPageResolver implements PageResolverInterface
{
    public function __construct(private ReadablePages $pages) {}

    public function resolvePages(array $ids): array
    {
        $out = [];
        foreach ($this->pages->visibleToCurrentViewer($ids) as $page) {   // your DTOs
            $out[$page->id] = new ResolvedPage($page->title, $page->url);
        }

        return $out; // missing = not visible
    }
}
```

```yaml
services:
    Nowo\MilkdownEditorBundle\Markdown\Resolver\PageResolverInterface: '@App\Infrastructure\Markdown\WikiPageResolver'
```

  The same pattern applies to `UserResolverInterface`, `HostFileResolverInterface` (or
  `ContextualHostFileResolverInterface` with a `RenderContextProviderInterface`), `FilePreviewResolverInterface`,
  `IconResolverInterface` and `CspNonceProviderInterface`.
- **Render through the port**: inject `MarkdownRendererInterface` / `MarkdownDiffRendererInterface` in your
  presentation or read-model layer, not in the domain.
- **Upload, collaboration and comment endpoints** are your controllers: call your use cases there and answer the JSON
  documented above. Validate comment anchors with `CommentAnchor::fromJson()` in the controller and store
  `toJson()` (or map it to your own value object).
- Leaf directives (`::issue{id=…}`): a `DirectiveRendererInterface` adapter loads the referenced objects in `prepare()`
  through your query port and renders escaped HTML.

Known limitations: `DirectiveRendererInterface` receives the bundle's `LeafDirective` node (a league/commonmark block);
`[[wiki:…]]` links require lower-case UUID ids; the HTTP contracts have no PHP DTOs yet, so endpoints build their JSON
arrays by hand.

## Rendering Mermaid and math on read pages

The PHP renderer outputs ```` <pre><code class="language-mermaid"> ```` and `[data-math]` elements. To draw them:

```twig
{{ nowo_milkdown_editor_assets() }}
<article class="nowo-md" id="page-body">{{ page.body|milkdown_markdown }}</article>
```

```js
// in your module script (nonce-aware)
await window.NowoMilkdownEditor.renderRichContent(document.getElementById('page-body'), { nonce: cspNonce });
```

Diagrams do not load images from other origins: Mermaid image shapes (`A@{ img: … }`) are removed before rendering,
`themeCSS` / `themeVariables` / `fontFamily` cannot be set from `%%{init}%%`, `style` / `classDef` / `linkStyle`
lines lose `url(…)` declarations, and remote `href`s and `url(…)` are removed from the SVG. Pass
`allowRemoteImages: true` only when the renderer's `allow_remote_images` is on as well. A formula KaTeX cannot
render, or one over 5 000 characters, 50 nesting levels or 200 scripts, or one that defines macros, keeps its source
and gets `data-math-error`; the others still render.

## JavaScript API and Stimulus

The module mounts every widget on load, on `turbo:load` and when one is added to the page. Add
`data-nowo-milkdown-manual` on `<html>` to disable auto-mounting — recommended on pages that also show untrusted
HTML through a sanitizer that keeps `data-*` attributes (see [SECURITY](SECURITY.md#permissions)). The editor
reads the CSP nonce from its `<script nonce>` element. `window.NowoMilkdownEditor` exposes `mount(el)`,
`unmount(el)`, `mountAll(scope)`, `instance(el)` (a promise of `{getMarkdown, setMarkdown, focus, destroy, …}`),
`renderRichContent(root, options)` and `createStimulusController(Controller)`:

```js
import { Controller } from '@hotwired/stimulus';
application.register('nowo--milkdown-editor', window.NowoMilkdownEditor.createStimulusController(Controller));
```

The widget root already carries `data-controller="nowo--milkdown-editor"`; mounting is idempotent. A
`nowo-milkdown:ready` event bubbles from the root once the editor is ready.

## Context menu

Add `context_menu` to a profile's (or field's) `features` (1.3). Right click, **Shift+F10** or the **ContextMenu** key
inside the editable open a menu with the actions that apply where the caret is:

| Group | Items |
|-------|-------|
| Clipboard | Cut, Copy, Paste, Paste as plain text (the paste items need the browser's clipboard permission; otherwise they are disabled with a "Use Ctrl+V" hint) |
| Link (caret in a link) | Open link (new tab, `noopener`), Copy link address, Remove link |
| Table (caret in a cell) | Insert row above / below, Insert column left / right, Delete row / column / table |
| Block | Turn into (text, headings 1–3, bulleted / numbered / task list, quote, code), Duplicate, Move up, Move down, Delete |
| Host | Items registered by the page (below) |

Read-only editors show *Copy* and host items only. **Shift** + right click, right clicks inside code blocks or form
fields and touch long-presses keep the browser's menu (spellcheck suggestions live there).

Add host items once per page (they appear in every editor's menu):

```js
const remove = window.NowoMilkdownEditor.contextMenu.register({
  id: 'ask-ai',
  label: 'Ask the team',
  shortcut: 'Alt+A',                                   // shown, and exposed as aria-keyshortcuts
  when: (context) => !context.selection.empty,          // optional
  run: (context) => openDialog(context.text),           // {root, selection, text, blockType, readonly, insertText}
});
```

Or change the menu per editor with the cancellable `nowo-milkdown:contextmenu` event (bubbles from the widget root):
`event.detail.groups` is the list of item groups (`{id, label, shortcut?, disabled?, items?, run?}`) and
`event.detail.context` the same context as above; `event.preventDefault()` cancels the menu.

## Markdown clipboard

Add `markdown_clipboard` to a field's `features` (1.5).

- **Smart paste.** Text copied from a code editor, a terminal or a plain text field reaches the clipboard with HTML
  that only wraps the text (`pre`, `code`, `div`, `p`, `br`, `span`). When that text looks like Markdown (headings,
  lists, `**`, links, fences, tables, quotes), it is parsed as Markdown of the dialect instead of pasted as a code-ish
  paragraph. Copies from web pages and documents (real formatting, links, lists in the HTML) keep the sanitising HTML
  path. Nothing is parsed inside a code block. A single paragraph joins the text at the caret; anything else is
  inserted as blocks.
- **Paste as Markdown** (**Ctrl / ⌘ + Alt + V**, and in the context menu) parses the clipboard text as Markdown
  whatever it looks like. It needs the browser's clipboard permission (`readText`).
- **Copy as Markdown** (**Ctrl / ⌘ + Alt + Shift + C**, and in the context menu, also for readers) writes the selection
  as Markdown of the dialect, as plain text, and says so in the live region.
- **Read pages.** `{{ nowo_milkdown_copy_markdown(page.markdown) }}` prints a "Copy as Markdown" button (options:
  `label`, `class`, e.g. `{class: 'btn btn-outline-secondary btn-sm'}`, and since 1.5.1 `icon`: `true` for an icon and
  the label, `'only'` for an icon-only button named by a visually hidden label and its `title`). It needs `nowo_milkdown_editor_assets()` on
  the page. The source travels in the page HTML: print it only for viewers who may read the page, and pass the
  Markdown they may read (page links carry ids, not titles).

  **Markup (public API since 1.5.1, stable within 1.x):**

  ```html
  <span class="nowo-milkdown-copy" data-nowo-milkdown-copy>
    <button type="button" class="nowo-milkdown-copy__button [nowo-milkdown-copy__button--icon] [your classes]"
            data-nowo-milkdown-copy-markdown data-copied="…" data-failed="…" [title="…"]>
      [<svg class="nowo-milkdown-copy__icon" aria-hidden="true" …>…</svg>]
      Label | <span class="nowo-milkdown-copy__label">Label</span> | <span class="nowo-milkdown-sr-only">Label</span>
    </button>
    <template>the escaped Markdown source</template>
    <span class="nowo-milkdown-copy__status" role="status"></span>
  </span>
  ```

  The editor module binds any `[data-nowo-milkdown-copy-markdown]` button inside a `[data-nowo-milkdown-copy]`
  wrapper: it copies the `<template>`'s text and writes `data-copied` / `data-failed` into the `role="status"` span,
  cleared after 4 s and on the next click.

The *Insert* group (`insert_menu`, with `context_menu`) adds *Image or file…* (when the field has uploads), *Icon…*
(with icons or `:` suggestions; 1.5–1.6: *Icon or emoji*) and the `/` blocks of the field. A new block goes after the
current one; an empty paragraph is reused. The icon goes inline at the caret (1.7).

## Block actions and colours

`block_actions` (1.4) adds a "⋮⋮" button beside the block under the pointer or the caret. It opens the block menu:
*Turn into*, *Color* (with `colors`), *Duplicate*, *Move up*, *Move down*, *Delete*. From the keyboard: **Ctrl / ⌘ + /**
opens the same menu at the caret and **Alt+Shift+↑ / ↓** move the block (announced in the widget's live region). The
button is not in the tab order, so Tab still leaves the editor. `block_drag` also lets pointer users drag the button to
move the block (ProseMirror's drop cursor shows where it lands).

`colors` (1.4) adds *Color* to the block menu, to the context menu (the selected text, or the block without a
selection) and a colour button to the selection toolbar. The palette has nine named colours: gray, brown, orange, yellow, green,
blue, purple, pink, red, each as a text colour and a background, plus *Default*. The Markdown stays portable:

```markdown
:mark[selected words]{text="red"}          text colour
:mark[selected words]{bg="yellow"}         background (1.0–1.2 wrote color="yellow": still read as the background)
::: {bg="blue" text="red"}                 a whole block (the container that also carries align=)
Paragraphs, lists or headings.
:::
```

Only names from `markdown.mark_colors` are rendered (as classes `nowo-md-text--NAME`, `nowo-md-bg--NAME`,
`nowo-md-mark--NAME`); anything else keeps the text without colour. Plain Markdown viewers show the directives as
text. Each colour is a token (`--nowo-milkdown-color-NAME`, `--nowo-milkdown-mark-NAME`) with WCAG AA contrast in light
and dark. When a text colour and a background are both set, the text uses the background's paired text colour, so
every combination stays AA (the text colour is kept in the Markdown). The menus offer the names of
`markdown.mark_colors`; text inside another text directive (`:note[…]`) is left without colour (one text directive
per character). **Colour is never the only
carrier of meaning**: use a callout, an icon or words for status.

## Icons and the icon picker

Since 1.7 (see [CONFIGURATION](CONFIGURATION.md#icons) for `menu_icons`, `toolbar_icons` and `icon_catalog`):

- **Picker.** With `icons` or `icon_catalog`, *Insert → Icon…*, `/icon`, the action bar's *Insert icon* and the last
  option of the `:` list (*Browse all icons…*, which keeps what you typed) open a picker. It inserts `:tabler-NAME:`
  **inline at the caret**, in the same paragraph (a caret in a code block gets a paragraph after it). Without icons
  and without the catalog these entries type `:` as before.
- **Search.** Names first (exact, prefix, word, substring), then Tabler's keywords and category; at most 60 options are
  shown, the live region says how many match.
- **Keyboard.** Focus starts in the search field (`role="combobox"`, `aria-activedescendant`): **Up / Down** move,
  **Page Up / Page Down** jump 8, **Enter** picks, **Escape** closes; focus returns to the editor.
- **Callout icons.** The callout header has an icon button (*Choose a callout icon* / *Callout icon: NAME*). Its
  picker has **Icons** and **Emoji** tabs (Shift+Tab reaches the tabs, Left / Right switch, Tab returns to the field)
  and a *No icon* option. The value is stored on the callout:

  ```markdown
  :::callout{icon="bulb" type="info"}
  A Tabler icon.
  :::

  :::callout{icon="💡" type="warning"}
  An emoji: Extended_Pictographic emoji, flags or keycaps, optionally with skin tones, VS16 and ZWJ sequences,
  at most 8 code points and 64 bytes (every emoji of the picker qualifies).
  :::
  ```

  The editor writes attributes sorted by name (`icon` before `type`). A value that does not resolve (not allowlisted,
  catalog off, unknown name, not an emoji) stays in the Markdown and is not drawn. The PHP renderer outputs
  `<div class="nowo-md-callout nowo-md-callout--TYPE nowo-md-callout--icon" role="note">`, then either
  `<svg class="nowo-md-icon nowo-md-callout__icon" aria-hidden="true">` or
  `<span class="nowo-md-callout__icon nowo-md-callout__emoji" data-emoji="…" aria-hidden="true">` (drawn by CSS, so the
  element has no text), then `<div class="nowo-md-callout__body">`. Emoji are Unicode text, never images.
- **Search indexes.** Text extracted from the rendered HTML contains only the callout body. Text extracted from the
  Markdown should drop directive fences and `{…}` attributes, or icon names would match searches.
## Comments

`comments` (1.6) lets people comment on a selection. Comments are **not** in the Markdown: the editor draws them as
highlights (decorations) from threads the host gives it, and **stores nothing**. The full host contract (anchor
format, endpoints, events, security) is the 1.6 comments contract; the essentials:

```php
$builder->add('body', MilkdownEditorType::class, [
    'features' => [...$features, 'comments'],
    'comments' => ['url' => $commentsUrl, 'csrf_token' => $token, 'can_create' => $canComment, 'panel' => 'margin'],
]);
```

```twig
{# Readers with the comment right but not the edit right: a read-only mount #}
{{ nowo_milkdown_view(page.body, {features: ['comments'], comments: {url: comments_url, can_create: true}}) }}
```

- **Start a comment:** select text, then the toolbar's *Comment* button, *Comment* in the context menu, or
  **Ctrl / ⌘ + Alt + M**. The editor emits `nowo-milkdown:comment-create` (cancelable) with `{anchor, text}`; without
  cancellation the built-in composer opens (when `url` is set). Not inside code blocks or math.
- **Anchors** (`v: 1`): a text quote (`exact`, `prefix`, `suffix`), offsets, a block hint and, while co-editing, Yjs
  relative positions. Validate them on the host with `Nowo\MilkdownEditorBundle\Comment\CommentAnchor::fromJson()`
  (it throws `InvalidCommentAnchorException`; answer 422) and store the normalised `toJson()`.
- **Resolution:** Yjs positions first, then the exact quote (context ranks duplicates); text that is gone makes the
  thread **orphaned** (`comment-orphaned`), never attached elsewhere. When an anchor drifts the editor emits
  `comment-anchors-changed`; the thread component PATCHes it with `base: updatedAt` (answer 409 when stale).
- **API:** `handle.comments.set(threads)`, `upsert`, `remove`, `status`, `selectionAnchor`, `start`, `focus`, `next`,
  `previous`, `showResolved`, `snapshot`, `refresh`, `open`, `reveal`, `count`, `mount`. Events: `comment-create`,
  `comment-created`, `comment-open`, `comment-changed`, `comment-orphaned`, `comment-anchors-changed`, `comment-error`,
  `comments-open-requested`, `comments-count` (all prefixed
  `nowo-milkdown:` and dispatched on the widget root).
- **Thread component** (with `url` and `panel` other than `none`): a *Comments* landmark beside the editor (`margin`
  aligns cards with their text on wide screens) or `sidebar`; threads with replies, reactions, resolve / reopen,
  edit / delete own, *Show resolved*, page-level comments. Endpoints under `url`: `GET /threads`,
  `GET|POST /threads[/{id}]`, `POST /threads/{id}/comments`, `PATCH /threads/{id}`, `PATCH|DELETE /comments/{cid}`,
  `PUT|DELETE /comments/{cid}/reactions/{emoji}`. Comment bodies are HTML rendered by the host with this bundle's
  renderer; the component copies an allow-list of it with DOM APIs. Avatars (`author.avatarUrl`,
  `resolvedBy.avatarUrl`) must be `https://` URLs without userinfo or same-origin paths starting with one `/`; anything
  else shows the initial. The picture (`.nowo-milkdown-avatar__image`, lazy, `referrerpolicy="same-origin"`) lies over
  the initial (`.nowo-milkdown-avatar`) and is removed if it fails to load. Serve inline images from your own URL
  (no `data:`), and list the origins your avatar URLs redirect to in `img-src`. Never pass a user-entered URL: every
  viewer's browser fetches it.
- **In a host drawer** (`panel: 'container'`, `container: '#wiki-comments'`, or `handle.comments.mount(el)` later): the
  selector takes the first match outside any editor, read view or contenteditable region (a heading or user content
  with the same id is skipped; `mount()` returns false for such an element and after `destroy()`), and the
  threads render into your element with no landmark, heading, layout or Escape handling of their own. Listen to
  `nowo-milkdown:comments-open-requested` (`{id}`, `null` for a new comment) to open the drawer before the thread is
  focused, and to `nowo-milkdown:comments-count` (`{open, resolved, orphaned, page, total}`, also
  `handle.comments.count()`) for the tab badge. A thread card scrolls to its text and flashes it
  (`handle.comments.reveal(id)`) without taking focus from the drawer; `handle.comments.focus(id)` instead selects
  the text and moves focus into the editor. Opening a thread focuses its first control (a new comment: the composer's
  textarea). A reply from someone else is announced only while the component is visible (not inside a `hidden`
  drawer); the count is never announced. The component is `width: 100%` with no positioning or fixed heights, so it
  fits a full-height drawer on phones; the host owns scrolling, Escape and focus restoration.
- **`handle.comments.open(id)`** opens the built-in thread view and emits only
  `nowo-milkdown:comments-open-requested` (`{id}`). It does **not** emit the cancelable `nowo-milkdown:comment-open`:
  only a click or **Enter** on a highlight (or a card in the list) emits that. Hosts must not expect a cancelable event
  from the API call; to draw your own thread view, cancel `comment-open` for user actions and do not call `open()`.
- **Live updates:** with `topic` and co-editing, the component listens to the hub for `{"threads": [ids]}` and
  refetches those threads; otherwise call `handle.comments.refresh(ids)`.
- **Keyboard:** **Ctrl / ⌘ + Alt + PageDown / PageUp** next / previous comment (selected and announced), **Enter**
  opens it, **Escape** leaves it. Highlights have a dotted underline as well as a background.

## Version view and diff

`version_view` (1.6) mounts an old version read-only with a banner:

```twig
{{ nowo_milkdown_view(revision.body, {features: ['version_view'], version: {label: revision.createdAt|date, restore: false, copy: false}}) }}
```

*Restore this version* and *Copy to a new page* only emit `nowo-milkdown:version-restore` / `version-copy` (the host
does the write); `restore: false` / `copy: false` remove them. Collaboration, uploads and comments are off.

`nowo_milkdown_diff(old, new)` (or the `Nowo\MilkdownEditorBundle\Diff\MarkdownDiffRendererInterface` service, whose
`render()` returns `MarkdownDiff {html, changes, fallback}`) renders a diff of two **Markdown** versions with the
bundle's renderer (per-viewer resolvers, nothing cached): blocks are matched (LCS), changed paragraphs get a word-level
diff. Stable markup, for sanitiser allow-lists:

| Element | Meaning |
|---------|---------|
| `div.nowo-md.nowo-md-diff[data-nowo-milkdown-diff]` | Wrapper |
| `h2.nowo-md-diff-summary` | *N changes* / *No changes* |
| `div.nowo-md-diff-block[data-change=added\|removed\|changed]` | A changed block |
| `ins.nowo-md-diff-ins`, `del.nowo-md-diff-del` | Inserted / deleted content |
| `span.nowo-md-diff-sr` | Visually hidden labels (*Inserted:*, *Deleted:*, *End of change.*) |
| `pre.nowo-md-diff-raw` | Fallback (`fallback: true`): an escaped line diff when a version is over `max_input_length`, has more than 2000 blocks or more than 500 changed blocks |

Blocks render one by one, so a footnote or reference-style link whose definition is in another block renders as
text in the diff, and heading ids are only unique per block.

## Heading ids

`markdown.heading_ids: true` (renderer) and the `heading_ids` feature (editor) give headings the same ids:
`nowo-h-` + a slug (lower case, runs of anything but letters, marks and digits become `-`, at most 80 characters,
`section` when empty; repeats get `-2`, `-3`, …). The prefix keeps a heading from clobbering a host element id or a
global. Only text and inline code count (mentions, page links, icons and raw HTML do not). Since 1.6 the editor
prefixes its heading ids even without the feature (Milkdown's default was the bare text; repeats then get `-#2`).
Ids are unique per document: two editors on one page, or both sides of a diff, can repeat an id.

### Explicit and stable ids (1.18)

A heading can carry its own id, the Pandoc / kramdown suffix:

```markdown
## Install guide {#setup}
## Año nuevo {#año}
## A literal \{#suffix} stays text
```

- Only spaces + `{#` + an id + `}` at the very end of an ATX or setext heading counts; nothing else (no class, no
  `key=value`). An id is lower-case Unicode letters, marks and digits joined by single `-`, 1–90 characters (the same
  grammar as `[[wiki:<uuid>#<id>]]`). A `nowo-h-` prefix is dropped.
- Ids per document: valid explicit ids are reserved first (the first occurrence wins), then every other heading takes
  its slug or the lowest free `-N` (`intro`, `intro-2`). At most 1000 headings get an id. PHP (`HeadingIds::resolve()`)
  and the editor (`resolveIds()`) give the same ids (shared vectors in `tests/Fixtures/heading-ids.json`).
- The suffix is written back only when the id differs from the slug (a renamed or repeated heading), so ordinary
  headings stay plain Markdown. Pandoc and MkDocs read the suffix too.

The editor always reads and writes the suffix. With the **`stable_heading_ids`** feature it also keeps ids when the text
changes:

- On load (and Markdown paste) every heading gets its explicit or implicit id.
- A new heading gets its slug, made unique, when the caret leaves it (or the editor loses the focus there): the id comes
  from the finished text. Renaming it later keeps the id and writes `{#old-id}`.
- After a split, paste or drop, a heading the change touched and whose id repeats another one gets a fresh id; the
  heading that existed before keeps its id (on a split, the left part).
- Co-editing: only the peer that made the change writes ids, in a local transaction that is not an undo step; a heading
  another peer is still typing is never given an id; ids from peers are validated whenever they are read. Two peers
  creating the same heading at once can leave a repeated id in the document: nobody rewrites it, and the DOM ids
  (`heading_ids`) and the PHP render give the later one the next free `-N`. Every host with collaboration logs folds
  `CollabSchema::VERSION` into its log epoch, with or without this feature (see UPGRADING), so tabs of an older editor
  reload. The id writes join the undo step of the change that caused them (a blur or a caret move writes outside it).

```php
$builder->add('body', MilkdownEditorType::class, ['features' => ['toolbar', 'heading_ids', 'stable_heading_ids']]);
```

### Section links in the read view (1.18)

`[[wiki:<uuid>#setup]]` links to the heading `nowo-h-setup` of that page. Its label is `Title › Section text` when you
alias the optional `Nowo\MilkdownEditorBundle\Markdown\Resolver\SectionResolverInterface`; otherwise the page title.
The renderer asks it once per document, only about pages your `PageResolverInterface` resolved for this viewer (a hidden
page shows *Content not visible*, never an anchor or a section):

```php
final readonly class WikiSections implements SectionResolverInterface
{
    /** @param array<string, list<string>> $anchors page id => bare ids */
    public function sectionTitles(array $anchors): array
    {
        return $this->outline->texts($anchors); // [pageId => [id => 'Section text']]; leave out what is not readable
    }
}
```

A "link to this section" anchor on every heading of your read view, after your sanitizer (no JavaScript needed; with
UiKit, `data-nowo-ui-clipboard-text` copies the absolute URL):

```php
$html = HeadingAnchorLinks::decorate($sanitizer->sanitize($html), $translator->trans('heading.anchor_link', [], 'NowoMilkdownEditorBundle'), $pageUrl);
```

A section that no longer exists leaves the browser at the top of the page (no element has that id). In a DDD host,
implement `SectionResolverInterface` as an infrastructure adapter over your read side, like the page resolver.

## Link picker (1.18)

The **`link_picker`** feature opens one picker from the link button (top bar and toolbar), `Ctrl+K` / `⌘K`, typing
`[[`, the `/` *Page link* item and *Edit link…* in the context menu:

- **Wiki page:** search, the current wiki first and other wikis grouped under their name; then *Top of page* or a
  section. The result is `[[wiki:<uuid>]]` or `[[wiki:<uuid>#<id>]]`.
- **External URL:** `http`, `https` and `mailto` (narrow them with `link_schemes`); a bare host becomes `https://`.
  Refused: other schemes, `//host`, user info, controls and bidi characters, `mailto:` with `?`, more than 2048 bytes.
  The preview shows the host (punycode for an internationalised name). `LinkUrl::check()` runs the same rules in PHP.
- A selected page link, or the caret in a link, opens the picker with its values. Closing the `[[` picker without a pick
  types the brackets back. After a pick the widget emits `nowo-milkdown:link-picked`
  (`{kind: 'page', pageId, anchor}` or `{kind: 'url', href}`).

```php
$builder->add('body', MilkdownEditorType::class, [
    'features'       => ['toolbar', 'top_bar', 'link_tooltip', 'heading_ids', 'stable_heading_ids', 'link_picker'],
    'suggestions'    => ['[[' => '/tools/wiki/spaces/docs/link-candidates'],     // same origin
    'link_sections'  => '/tools/wiki/spaces/docs/link-candidates/{id}/sections', // same origin, with {id}
    'link_schemes'   => ['https', 'mailto'],                                     // optional, narrows the default
    'link_title_url' => '/tools/wiki/page-titles',
]);
```

**Host contract** (both GET, JSON, same origin, session cookie; the editor sends `Accept: application/json`):

| Endpoint | Answer |
|---|---|
| `suggestions['[[']` + `?q=<query>` | `{"here":[{"id":"<uuid>","label":"Title","url":"/p/…"}],"others":[{"wiki":"<name>","pages":[{"id":…,"label":…,"url":…}]}]}` |
| `link_sections` with `{id}` = a page UUID | `{"sections":[{"id":"setup","level":2,"text":"Set up"}]}`, or 404 |

- `q` is at most 100 characters, without control or bidi characters; an empty `q` asks for recent or top pages.
- The editor keeps at most 10 `here` pages, 5 other wikis with 3 pages each (10 in all), 200 sections; invalid UUIDs,
  invalid ids, levels outside 1–6 and empty texts are dropped; labels are rendered as text; `url` goes through the same
  `safeUrl()` as the page titles. A plain array of `{id, label, url}` (the 1.0 `[[` answer) is read as `here`.
- The host decides what the viewer may see: answer only readable pages (and ancestors), name a wiki only when it has a
  readable hit, give the same empty answer for "no match" and "not allowed", match titles only, take sections from the
  viewer's render, rate-limit per user and send `Cache-Control: private, no-store`. WikiBundle 1.40 implements both
  endpoints.
- Collaboration: fold `CollabSchema::VERSION` into the log epoch unconditionally (see UPGRADING).
- Without a candidates URL (or a cross-origin one) the picker offers external URLs only; without `link_sections` a page
  is linked without a section. Without the feature nothing changes: `[[` keeps the 1.0 suggestion list.

## Embeds (1.20)

An **embed** shows content of another site (a video, a diagram, a document viewer) in a sandboxed frame. The host lists
the providers it allows (`embeds.providers`, see [CONFIGURATION](CONFIGURATION.md#embeds-120)); the bundle ships none.
Without providers nothing changes.

**Markdown form.** The leaf directive `::embed{provider=<name> id=<id>}` holds the provider and the id only, never a URL:

```markdown
::embed{provider=youtube id=dQw4w9WgXcQ}
```

The frame URL is always rebuilt from the provider's https template, with the id URL-encoded (`encodeURIComponent`)
after it matched the provider's `id` pattern (1 to 128 characters, never only dots). A directive with an unknown provider, an id its pattern refuses, a label
(`::embed[…]`) or any other attribute (`src=`, `url=`, `allow=`…) is shown as plain text in an editor with providers and
never becomes a frame. An editor without providers keeps `::embed` as an inert block, so nothing is lost when a page is
edited in a field that does not offer embeds.

**Inserting.**

- **Paste** a URL that a provider's `match` reads: it is inserted as a link and a dialog asks *Embed this link?* with
  *Embed* (focused) and *Keep as link*; `Esc` keeps the link. Any other URL stays a link without a question. *Embed*
  replaces the paragraph when the link is all it holds, otherwise the embed follows the paragraph (in a table cell the
  link stays).
- **`/embed`** (*Embed…* in the `/` menu and in the context menu's *Insert* group) asks for a URL and accepts only one a
  provider reads; otherwise it names the accepted providers.

Both dialogs are native modal `<dialog>` elements (`showModal()`: the browser moves the focus in and back and closes on
`Esc`), named by their heading, inside the widget so they use its theme tokens.

**Rendering in the editor.** An aspect-ratio box (one class per ratio, no inline style) with a placeholder card (the
provider's title and *Loading…*) under the frame until it loads:

```html
<div class="nowo-milkdown-embed nowo-milkdown-embed--16-9" role="group" aria-label="Embedded content: Video" …>
  <div class="nowo-milkdown-embed__box">
    <div class="nowo-milkdown-embed__placeholder">…</div>
    <iframe src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" sandbox="allow-scripts allow-same-origin allow-presentation"
            referrerpolicy="no-referrer" loading="lazy" allow="fullscreen" title="Video"></iframe>
  </div>
</div>
```

The `sandbox` tokens are fixed: players need scripts and their own origin (storage, media); `allow-presentation` lets
them cast. No popups, forms, top navigation or downloads. `allow="fullscreen"` is the only delegated feature (players go
full screen); no camera, microphone, autoplay, clipboard or geolocation.

**Server side.** `Nowo\MilkdownEditorBundle\Embed\EmbedProviders` applies the same rules in PHP, for a renderer of the
`embed` leaf directive (a `DirectiveRendererInterface`) or any other server code:

```php
use Nowo\MilkdownEditorBundle\Embed\EmbedProviders;

$providers = EmbedProviders::fromArray($config);          // strict: throws InvalidEmbedProviderException
$providers = EmbedProviders::fromUntrusted($fromDatabase); // lenient: invalid entries dropped

$providers = EmbedProviders::fromArray($config, ['https://app.example.com']); // + your own origins (refused)

$embed = $providers->resolveDirective($node->label, $node->attributes); // no label, exactly provider + id, or null
if ($embed !== null) {
    // $embed->url (the https frame URL), $embed->provider->title, $embed->provider->aspectClass() (16-9)
}
$embed = $providers->match($pastedUrl);                    // the provider that reads a URL, or null
```

**Own origins from the profiles (1.21).** To use a profile's own origins, read
`ProfileRegistry::get($profile)['embeds']['own_origins']` and pass the list **unchanged** to `EmbedProviders`
(`fromUntrusted($entries, $own)`, `fromArray()`, `->withoutOrigins($own)`). When an env value could not be read the list
holds `EmbedProviders::UNREADABLE_OWN_ORIGIN`, which turns every provider off (fail closed); filtering the list would
remove that guard. Never pass the list to the form option `embeds`: the field builds that option from the profile.

A frame is never rendered on the page's own origin: when the frame URL is on `location.origin` the editor (also
read-only) shows a link card instead, and a provider whose template is on the request's origin is dropped from the
field. Serve your own embeddable files from a separate origin (see [SECURITY](SECURITY.md#embeds-120)).

The bundle's own renderer (`milkdown_markdown`) keeps `::embed` an empty inert block, as every leaf directive without a
host renderer. A public page should render a link to the provider rather than a frame.

## Keyboard and accessibility

- The editable is a named multi-line textbox; the suggestion list follows the listbox pattern with
  `aria-activedescendant`, and a polite live region announces the number of results.
- **Tab** / **Shift+Tab** nest and un-nest list items, move between table cells and indent in code blocks
  (**Escape** then **Tab** leaves a code block); anywhere else Tab moves focus out of the editor.
- Menu, `/` and action-bar icons are decorative (`aria-hidden`); the label is the accessible name. The icon picker
  follows the combobox + listbox pattern (above).
- The context menu (`context_menu`) follows the WAI-ARIA menu pattern: Up / Down (wrap), Home / End, type-ahead,
  Right / Enter opens a submenu, Left / Escape closes it, Escape or Tab closes the menu and focus returns to the
  caret.
- Menus, the `/` and suggestion lists and the icon picker render in the **top layer** (1.8, `popover="manual"`):
  sticky headers, drawers, modal dialogs and transformed ancestors of the editor cannot cover or move them. They stay
  inside the widget in the DOM (theme tokens, dark mode); without the Popover API they move to `<body>` (or the open
  modal dialog) with the tokens copied.
- Dragging files has a keyboard alternative (WCAG 2.5.7): `/file`, *Insert → Image or file…* and the action bar.
- Comments (1.6): **Ctrl / ⌘ + Alt + M** comments on the selection, **Ctrl / ⌘ + Alt + PageDown / PageUp** move
  between comments (selected and announced), **Enter** opens one, **Escape** returns; the thread list is a named
  `complementary` region.
- Every control is named (table handles, code-block buttons); task items are real checkboxes; focus rings are
  visible; token colours meet WCAG AA in light and dark.

## Forms in Twig

Never write raw `<form>`, `<input>`, `<textarea>` or `<select>` in templates (REQ-TWIG-005): render the form with
`form_start` / `form_row` / `form_end`. The widget's textarea comes from the form theme.

## Overriding templates

| Template | Purpose |
|----------|---------|
| `Form/milkdown_editor_theme.html.twig` | The `milkdown_editor_widget` block |

Copy it to `templates/bundles/NowoMilkdownEditorBundle/<subpath>` and edit. The override directory is registered
before the bundle's views; extend the original with `@!NowoMilkdownEditorBundle/<subpath>`. **Freeze rule:** an
override is your copy — compare it with the bundle's template after each upgrade (see [UPGRADING.md](UPGRADING.md)).
Keep the `data-nowo-milkdown-options` root and the textarea.

## Overriding translations

Add `translations/NowoMilkdownEditorBundle.<locale>.yaml` to your application:

```yaml
ref.hidden: 'Private page'
editor.placeholder: 'Write the page…'
```

## Browser console

The bundle's script logs one line when it loads (`📦 [milkdown-editor] script loaded, build: 2026-11-23 14:05 UTC`) so a developer can tell which build a page runs. To silence it, set `<html data-nowo-console="quiet">` or `globalThis.NOWO_CONSOLE = 'quiet'` before the script loads; nothing is printed then. The default is unchanged.
