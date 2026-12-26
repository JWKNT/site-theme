# Reusable components

The [working gallery](../components.html) demonstrates the optional v2 component
layer. The foundation remains `base.css` and `theme.js`; components do not load
themselves into existing consumers.

```html
<script src="https://jehlp.net/site-theme/v2/theme.js"></script>
<link rel="stylesheet" href="https://jehlp.net/site-theme/v2/base.css">
<link rel="stylesheet" href="https://jehlp.net/site-theme/v2/components.css">
<link rel="stylesheet" href="assets/styles.css">
<script src="https://jehlp.net/site-theme/v2/components.js" defer></script>
```

## Ownership

| Pattern | Shared contract | Page responsibility | Current adopters |
| --- | --- | --- | --- |
| Page identity | `.site-header--identity`, `.site-brand`, `img.site-mark`, `data-site-tone` in base CSS | Transparent subject PNG/title and useful local links; Home emblem beside the theme dial | Theme docs, guide, readers, reports, puzzles, writing |
| Directory | `.ui-directory`, list/link semantics, row boundaries | Columns and grouping; `--directory-rule` / `--directory-space` | Homepage, MTL, gallery |
| Toolbar | `.ui-toolbar`, `.ui-field`, `.ui-field--search` | Labels, filter state, widths, result rendering | Armory, consensus, gallery |
| Single-choice select | `data-ui-select` on a native `select` | Native options/value/name, labels, change handlers, programmatic synchronization | Home search, Readers search scope, Erdős demos, Links, Profile, consensus, Armory, Albatross voyage, puzzles, gallery |
| Segmented controls | `.ui-segmented`, `aria-pressed` buttons or `aria-current="page"` links | Selection state and actions; not an ARIA tab widget | Consensus |
| Responsive disclosure | `data-disclosure="(max-width: 650px)"` button + `aria-controls` region | Breakpoint, label, region layout | MTL contents, Armory/puzzle filters, gallery |
| Section index | `data-section-nav` on native anchor navigation | Section IDs, shell, section content | Profile, NGU dashboard, gallery |
| Table overflow | `data-scroll-region` + accessible name on a wrapper | Matrix need, caption/headings, column geometry; no pagination | Profile, dashboard, MTL, gallery |
| Table header band | `.ui-table` on one native table | Widths, numeric alignment, cell content, bounded wrapper height | Consensus, Profile, dashboard, MTL, Armory, gallery |
| Dialog | `.ui-dialog`, `.ui-dialog-body`, `.ui-dialog-dismiss`, `data-dialog` | Title relationship, content, `showModal()`, domain actions | Armory, Profile, consensus, gallery |
| Copy code | `data-copy-code` on `pre` containing `code` | The actual snippet | MTL, gallery |
| Code listing | `.ui-code` on `pre`, `hljs-*` spans, `--code-*` tokens | Build-time highlighter, language, disclosure and loading | Pokémon Reborn scripts and notes, gallery |
| Mathematics | Native MathML, `--math`, `.ui-equation`, `.ui-math-char` | Build-time typesetter, formula content, figures | AI Math Results, gallery |
| Link preview | Open Graph and Twitter card tags in `head`, `v2/cards/<symbol>.png` | Page title, description, canonical address, image choice | Every page |
| Human mark | `.ui-human` on a block, one `.ui-human-mark` inside it, `v2/icons/human.svg` | Only text that the owner wrote, in the owner's exact words | Homepage introduction, gallery |

CSS classes define appearance; data attributes opt into behavior. Do not put
filtering, dataset interpretation, telemetry, puzzle rules, or network calls here.

## Link preview

Discord, Slack, Teams and other apps read these tags, without scripts, when someone shares a link.
Put them in the `head` of every page, after the canonical link. A not-found page, a redirect, a build source and a fragment that a page loads (marked `noindex`, with no canonical link) need none.

```html
<meta name="description" content="What is on the page, in one sentence.">
<link rel="canonical" href="https://jehlp.net/<site>/<page>">
<meta property="og:type" content="website">
<meta property="og:site_name" content="jehlp.net">
<meta property="og:title" content="Page · Site">
<meta property="og:description" content="What is on the page, in one sentence.">
<meta property="og:url" content="https://jehlp.net/<site>/<page>">
<meta property="og:image" content="https://jehlp.net/site-theme/v2/cards/<symbol>.png">
<meta property="og:image:width" content="600">
<meta property="og:image:height" content="600">
<meta property="og:image:alt" content="The <Site> symbol">
<meta name="twitter:card" content="summary">
```

- `og:title` names the page without "· jehlp.net", which `og:site_name` gives. A subpage adds its site: `Glossary · Black Sheep Town`.
- `og:description` says what is on the page in 25 to 220 characters. Do not repeat the title.
- `og:url` is the canonical address. Every address is absolute and uses https.
- The image is the card of the subject symbol: an opaque 600px square, made by `tools/make_cards.py` from `v2/symbols/`. A site that keeps its own mark makes its card with `python3 tools/make_cards.py mark.svg card.png`.
- A page whose subject is a picture can show it: a painting, a puzzle diagram. Use an opaque PNG or JPEG of 200px or more on each side. A picture at least 1.3 times as wide as it is high uses `summary_large_image`; a card or a narrower picture uses `summary`.
- Do not use SVG or a transparent PNG: many apps cannot show SVG, and some fill transparency with black.
- `node tools/check-embeds.mjs <files or folders>` checks local pages; `node tools/check-embeds.mjs https://jehlp.net/<site>/ --crawl` checks linked pages within the named directory. A crawl from the domain root can reach every linked project.

## Behavior contracts

**Page identity.** This is CSS-only and needs no optional component script. Add
`data-site-tone="blue"` (or `plum`, `teal`, `ochre`) to the body. Use a plain title
on every page. Put useful links to the project landing page in local navigation. Never point the brand or navigation to the global home directory. The
decorative mark is a transparent PNG with empty `alt`; the title remains text.
Use `img.site-mark` with `width="32" height="32"`, never a Unicode glyph or emoji.
Keep one mark per header and let the navigation wrap naturally. Long titles may
wrap; local puzzle navigation can use a named horizontal scroll region.
The masthead uses the shared homepage frame rather than a content-specific width.
Its native utility pair occupies a reserved CSS lane from first paint; title and
local links may wrap without moving Home/theme. Keep the header at document top
and let it scroll normally. Use `--site-frame-width` and `--site-frame-top` for
independent reading chrome, with the same safe insets and stable scrollbar gutter.
Omit GitHub Source buttons/links from the header. Preserve meaningful provenance
elsewhere and keep downloads or project-local navigation that serve the page.

```html
<header class="site-header site-header--identity">
  <div class="site-brand">
    <img class="site-mark" src="https://jehlp.net/site-theme/v2/marks/profile.png" width="32" height="32" alt="">
    <span class="site-title">Project title</span>
  </div>
  <nav aria-label="Page links">
    <a href="#reference">Reference</a>
    <span class="site-utility-pair">
      <a class="site-home" href="https://jehlp.net/" aria-label="Home — jehlp.net" title="Home — jehlp.net"><span aria-hidden="true">✳</span></a>
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Use dark theme"></button>
    </span>
  </nav>
</header>
```

The 25 maintained PNGs in `v2/marks/` are `site-theme.png`, `home.png`,
`mtl-guide.png`, `profile.png`, `mystery-report.png`, `ngu-idle-dashboard.png`,
`logical-solver.png`, `bl2.png`, `box-puzzles.png`, `black-sheep-town.png`,
`albatross-koukairoku.png`, `writing.png`, `puzzles.png`, `baba-is-you.png`,
`readers.png`, `eastern-star.png`, `links.png`, `pokemon-reborn.png`, `ai-math.png`, `omniscient-readers-viewpoint.png`, `style-library.png`, `better-minecraft-1-12-2.png`, `ai-painting.png`, `omnifactory.png`, and `notes.png`. Use a unique mark for each project; subpages within that project may share its mark. Choose the relevant
subject and check both color modes. Abstract, single-ink SVG geometry in
`v2/symbols/` is authoritative; `tools/make_symbols.py` renders transparent black
PNG mastheads and circular white-on-black favicons. Dark mode inverts only mastheads and
decorative divider images, never diagrams or game art.
Publish a new mark before adopting its URL; embed the PNG in offline exports.

**Link direction marks.** Use `<span class="ui-link-arrow" aria-hidden="true"></span>` after a descriptive link label.
The shared base stylesheet draws the homepage arrow with CSS. It does not depend on a font or Unicode presentation.
Keep the mark out of the accessible name. Local styles can control placement and visibility.
Home, Armory source links, MTL Markdown links, and puzzle provenance links use this mark.

**Human mark.** AI writes and programs jehlp.net under the owner's supervision. The human mark
identifies a passage that the owner wrote. Add `class="ui-human"` to the block that holds the
owner's words, and put one `.ui-human-mark` inside it. The optional component stylesheet draws a
square bracket in the right margin of the block, with the human figure from `v2/icons/human.svg`
beside it. The block reserves that margin with right padding, so the mark never covers text.
The mark size follows the text size. To change it, set `--human-mark-size` on the block.
Where the page has a right margin, set `--human-mark-hang` on the block to move the mark out
into that margin, up to the full mark width, `calc(var(--human-mark-size) * 7 / 3)`. The block
gives up the same amount of padding. Set it only where the margin has room for the mark.
The figure uses the muted ink and the bracket uses the strong line color, in both color modes.
The mark prints, and it uses the system text color when forced colors are on.

```html
<div class="ui-human">
  <p>Text that the owner wrote.</p>
  <span class="ui-human-mark" role="img" aria-label="Written by a human" title="Written by a human"></span>
</div>
```

Use the mark only on text that the owner wrote, and keep those words exactly. Do not apply the
technical writing rules to them. Mark a whole block, not a phrase inside a sentence. Screen readers
announce the mark as "Written by a human". An offline export keeps `components.css` and
`icons/human.svg` together, because the stylesheet loads the figure by a relative URL.

**Single-choice selects.** Keep an ordinary native `select`, its `id`, `name`,
options, initial selection, label, and application `change` handlers. Add
`data-ui-select` and load the optional component layer. The script adds the shared
reader-like trigger/listbox and hides the native control only after setup. Without
the script, the native control remains usable. Multiple selections and expanded
native listboxes are intentionally left native. The richer VN chapter browser
retains its own grouped/searchable chapter context; do not stack this enhancement
on top of it.

```html
<label class="ui-field" for="detail"><span class="sr-only">Detail</span>
  <select id="detail" name="detail" data-ui-select>
    <option value="broad">Broad overview</option>
    <option value="detailed">Detailed populations</option>
  </select>
</label>
```

The square trigger and options use 14px UI type and the shared minimum control
height (36px desktop, 44px coarse pointer). Arrow keys, Home/End, and typeahead move
the active option; Enter/Space confirms, Escape dismisses without changing the
selection, and Tab closes while retaining normal focus travel. The chosen option
updates the native value and emits bubbling `input`/`change` events. Native form
submission, reset, required state, and disabled choices remain authoritative.
The option popup may be wider than a compact trigger so its labels remain
readable. It fits the options up to the viewport width and stays inset from both
screen edges; longer labels wrap within that bound.

After assigning `.value` or `.selectedIndex` programmatically, call
`window.JehlpUI?.enhance(select)` to resync presentation; those property assignments
do not emit a change event. Enhance again after populating options or replacing
controls. The call is idempotent. Keep local width/layout rules, but remove
conflicting control styling and superseded custom-menu listeners.
Page keyboard shortcuts must respect `event.defaultPrevented`, so Escape can close a menu before closing its parent search surface.
Readers and Erdős vendor the same component files for their self-contained static exports.

**Disclosures.** Start the toggle `hidden` and the region visible. The script
exposes the toggle at its narrow breakpoint and uses native `hidden` on the closed
region. Escape from the toggle or region closes it and returns focus. Same-page
anchors close the region and focus their target; modified clicks retain browser
behavior. An optional `data-disclosure-close="results"` button inside the region
closes it and focuses the named results element. Close buttons also start hidden;
the component manages their breakpoint visibility. Without the optional script,
the material remains visible. This is an in-flow pattern, with no modal backdrop,
scroll lock, or focus trap.

**Section indexes.** Use same-document anchors and visible target sections. The
component sets `aria-current="location"` as the reader scrolls and keeps the active
link horizontally visible. Explicit navigation focuses the target; passive
scrolling does not. Nav height sets `--section-offset` on its parent. The shared
selector applies that scroll margin to sibling sections, including after text
enlargement. Other structures can consume the variable locally. Do not also run a
local scroll-spy over the same links. Native anchors survive a missing script.

**Overflow.** Mark a wrapper around a table, never the table itself, and provide
`aria-label` or `aria-labelledby`. A cue appears above it only when columns
overflow. A named, focusable region is added only while horizontal or vertical
scrolling is needed; existing descriptions are preserved. Resize observation
handles disclosure/dialog opening and table size changes. Replacing the wrapper
requires another enhancement call. Column widths and sticky identifiers stay
local: a fixed first column can obscure most of a phone viewport.

Reserve this pattern for a real matrix whose columns need simultaneous comparison.
A paginated collection should instead flow naturally with the document, keeping
essential columns visible and disclosing secondary fields in record details.
Do not combine pagination with an internally scrolling two-axis table. Ordinary
document scrolling is not a second table navigation model.

**Table header bands.** Add `class="ui-table"` to one native table. When a matrix
needs overflow, place it inside the named wrapper above. The complete `thead`
sticks as one opaque band; individual
header cells and row headings stay in normal table layout. Separate borders with
zero spacing keep the divider attached while scrolling. Do not split headings
and rows into different tables or add a top margin inside the scroll region.
Column widths, numeric alignment, and the wrapper's optional maximum height stay
local. Use `scope="col"` / `scope="row"` and preserve native captions. Regular
values and header labels are at least 14px in normal case; prose cells are 16px.
For overflowing matrices, check horizontal, vertical, and combined scroll, not
only the initial position. Confirm paginated rows have no internal scrollport.
Without this optional stylesheet the native table remains usable. A naturally
flowing, short paginated table may keep its complete header static with a local
`thead` override. Sort direction needs no visible priority digit; primary/secondary
sorting belongs in explicit advanced controls and accessible labels.

**Puzzle transitions.** Use one `.site-divider` with a decorative PNG at the
start of the main puzzle unit, after complete rules and worked examples. The
unit includes its lead-in, solve links, main grids, and reference diagrams; never
put the ornament between those links or introductory words and their grids.
The first image may be an example and is not a reliable boundary.

The public renderer delegates boundary selection to `puzzles/lib/puzzle-content.mjs`.
It uses a uniquely named main SudokuPad link (Penpa+ fallback) and retains the
containing solve-link paragraph with the puzzle. Two reviewed exceptions put the
divider before the Loop lead-in `And here is the main puzzle:` and before the
first of Roller's paired main grids. Keep these exceptions explicit; do not turn
them into a general first-image heuristic. Ambiguous new content needs an explicit
semantic boundary rather than a guessed image match. Preserve exact text, links,
all diagrams, and their source order. The current 126-page archive has 48 example
diagrams before the boundary and 129 main/reference diagrams after it (177 total).

Use `v2/ornaments/puzzle-transition.png` with empty `alt` inside the hidden
decorative wrapper, not the `v2/marks/puzzles.png` masthead logo. The 128px RGBA
asset is generated by `tools/make_ornaments.py`: a hollow lozenge with two points,
not another subject illustration. Layout and orientation stay local. Jekyll's
separate `data-image-decoration` opt-out keeps its image-caption processor from
framing a decorative mark. An existing layout-specific placement is not evidence
that the main-unit boundary has been verified.

The public archive's `.puzzle-sheet` wraps the entire main segment, with the
divider as its top edge and `.puzzle-sheet-body` supplying a modest responsive
inset. One thin square frame and a neutral surface ground the grid; no shadows,
internal scrolling, image filters, or added headings. Examples remain outside.
The frame includes paired grids, post-grid solve links, notes, and reference
charts, not just the first image. Print hides the ornament and restores a normal
top border.

The divider's grid columns already leave a real gap between its two hairlines.
Keep the ornament image's CSS background transparent as well as the PNG itself;
a page-colored backdrop creates a rectangular cutout over the sheet's different
surface color. Preserve the image padding instead of painting over the line.

An optional `.puzzle-actions` native nav groups only a leading solver-only run,
with `aria-label="Solve this puzzle"`. The public generator recognizes named
SudokuPad/penpa+ links plus their existing whitespace/empty-anchor/paragraph
wrappers. Only this verified run uses flattened paragraph layout. Do not apply
`display: contents` to arbitrary puzzle prose. The two image-first exceptions keep
their solve links after the grids. All wrappers are insertion-only; stripping
them must recover the exact source HTML apart from the existing image-path rewrite.

Imported anchors without `href` can contain ordinary prose, including example
introductions and notes. Give those wrappers inherited text color and no link
decoration, including on hover; reserve link styling for `a[href]`. Never hide
no-destination anchors outside the verified solver-only action row.

**Dialogs.** Name the dialog with `aria-labelledby`. Place a native
`<form method="dialog" class="ui-dialog-dismiss">` before its body, with a named
close button. Additional Done buttons can reference that form through
`form="dismiss-id" type="submit"`. The browser owns modal focus, Escape, closing,
and focus restoration. The optional script adds dismissal only when a pointer
click starts and ends outside the dialog rectangle. Clicking padding or dragging
text outside does not close it. Observe `close` for URL cleanup instead of
overriding Escape. Use `--dialog-width` to vary shell width.

**Code listings.** Highlight source during the build with a pinned highlight.js
version. Never load a highlighter or its theme in the browser. Use
`<pre class="ui-code" tabindex="0" aria-label="Source of name.py"><code class="hljs language-python">`.
The shared rules color the `hljs-*` spans with `--code-*` tokens, which alias the
theme tones; dark mode and print follow without a second palette. Long lines
scroll inside the named block. `.ui-code--wrap` wraps data whose values are prose,
such as pretty-printed JSON. A highlighted listing has the same text content as
its source. For a large collection, give each listing a native `details` element,
fetch a static fragment on the first open, and keep a plain-text source link in
the closed panel for use without JavaScript. Fragment loading stays local until a
second consumer needs it. See the `jehlp-code-highlighting` skill.

**Mathematics.** Typeset formulas during the build as native MathML with a pinned
Temml. Never load a typesetter in the browser, and do not put a formula in an image.
`components.css` styles every `math` element with the `--math` face. The Latin Modern
Math file downloads only when a page shows math. Put a display formula in
`<div class="ui-equation" data-scroll-region data-scroll-noun="of the formula" aria-label="Formula">`, so a long formula
scrolls inside its block and the overflow hint names the formula, not columns. Use `.ui-math-char` for a letter such as ℤ in a heading or other
plain text, because Wrenfold Text does not include those letters. The Erdős 1016 guide
keeps its own vendored copy of the same font. See the `jehlp-math-explainer` skill.

**Code copying.** Success is reported on the button. If clipboard access fails,
the code is selected for manual copying and the button explains this. Only the
`code` text is copied. Clipboard access occurs only after the reader activates Copy.

## Recording catalogues

Keep one native video player and ordinary direct media links in generated HTML.
An optional controller may enhance selection and shareable level fragments, but
must not autoplay or intercept modified clicks. Re-selecting the current item
preserves playback and avoids duplicate history; unrelated fragments such as a
skip target retain the current item. Back to an empty fragment restores the
initial item. Update title, poster, duration and current-state label together.
If a page provides custom PiP, feature-detect it and report failures honestly.
Baba instead leaves PiP to native browser controls and has no dedicated download
controls; direct level links retain native playback access.

Derive recording counts and latest dates from validated data. Keep test fixtures
independent of a live catalogue's count/date so additions use the same generator.
The initial implementation remains local to `baba-is-you/lib/catalogue.mjs` and
`assets/player.js`; do not add a shared runtime dependency until another consumer
needs it. Test controller decisions separately from real playback and native PiP.

Playback-speed presets use the existing `.ui-segmented` appearance with native
buttons and `aria-pressed`, not tabs. Baba's local `assets/playback-speed.js` binds
a hidden `[data-playback-speed="video-id"]` group to its native video. Buttons
use `data-playback-rate`; the group has an accessible Playback speed name. The
controller sets `playbackRate` and `defaultPlaybackRate`, listens for native
`ratechange`, and never plays, pauses or seeks. The selected rate survives clip
changes for that page session. No-JS leaves the group hidden and native controls
available. Unsupported requests get a nearby live-status message. Keep this
small behavior local until another real consumer needs a shared runtime module.

### Grouped recording navigation

Baba uses native `details.world-group[data-world]` with a named `summary` and
recording count, containing one ordered level list. Its local `lib/worlds.mjs`
renders full world names and short in-world labels without changing original IDs,
titles or media paths. Groups follow first appearance, with no fixed world limit.
The local `assets/world-browser.js` uses `BabaWorldBrowser.reveal(row)` to open the current
recording's group on selection or history changes without controlling playback.
Native groups and links work without scripts; print temporarily expands all rows.
World groups are the sole catalogue navigation; do not restore search or a custom
PiP button. A single transparent, decorative rule-tile SVG from `lib/ornament.mjs`
occupies the former search space above the groups, replacing the plain heading
rule. Its three linked tiles evoke Baba's rules without repeating the PNG
masthead. Use theme colors and no opaque rectangle behind the symbol. Keep this
single-consumer controller and ornament local rather than adding a global framework.

## Dynamic content and release

The one public API is `window.JehlpUI.enhance(root = document)`. Initialization runs
at DOM readiness. Call `window.JehlpUI?.enhance(container)` after inserting new
components and after programmatic select-value changes; it accepts an element or
document, includes the root itself, and is idempotent. There is no framework,
runtime dependency, global DOM mutation
observer, or network request. Controllers live for the document lifetime;
virtualized apps that repeatedly discard roots should add a disposal contract
before adopting this static-page helper.

Publish new optional assets before consumers reference them. Native fallback
markup stays useful if the script fails. Existing base/reader consumers need not
load this layer. Rebuild offline exports after changing their embedded assets.

Run `node --test tests/*.test.mjs`, then check real focus, breakpoint transitions,
overflow, and light/dark modes on the gallery and consumers. DOM stubs test
controller decisions, not browser accessibility.

## Header Home emblem

Place a native link immediately before the existing header theme button, keeping
both in an inline-flex `.site-utility-pair` when the button is authored:

```html
<span class="site-utility-pair"><a class="site-home" href="https://jehlp.net/" aria-label="Home — jehlp.net" title="Home — jehlp.net"><span aria-hidden="true">✳</span></a><button class="theme-toggle" data-theme-toggle aria-label="Change theme"></button></span>
```

Shared CSS draws a fine open door for Home. Home, theme and the opt-in
`button.site-search` slash share the same geometry, muted ink and hover rule. The
44px link retains a visible focus ring and normal native navigation. Keep the
existing header placement and scrolling behavior. Never add a Home footer or
reserve bottom space for it. The theme script creates/pairs missing links and
migrates obsolete cached docks without touching page content. NDB Idle is exempt.
Only a page without an existing header uses an in-flow `.site-utilities` header.
For offline builds embed `icons/home-doorway.svg`.
