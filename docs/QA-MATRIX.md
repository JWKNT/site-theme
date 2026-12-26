# Local review matrix

Run against the candidate shared assets, not an unchanged production CDN. Serve
sibling repos from their parent and route `https://jehlp.net/site-theme/` to the
local `/site-theme/` when reviewing (a temporary response rewrite or browser request
interception is fine). Do not commit temporary local asset URLs. Jekyll needs a
fresh generated build; the archived `_site` is stale after source edits.

| Scope | Exercise | Pass condition |
| --- | --- | --- |
| All affected sites | 390px and 1440px, light/dark, keyboard, 200% text | No clipped primary labels or document-wide overflow; visible focus; first useful task stays apparent |
| Page identity | PNG loaded at 32px in both modes; long title and 200% text | Relevant transparent image, empty alt, reserved dimensions; no Unicode masthead stand-in |
| Narrow headers | At 390px, enlarge the text to 200%. Try a page with a symbol, a long title and both controls. | The title can wrap below the symbol. Home and theme stay separate. Words do not break into a column of letters. |
| Direct search links | Press / on the homepage and type ai. Try erdos, a quoted phrase and a site filter. | The two AI pages appear above the results for ai. The accent in Erdős is optional. A quoted phrase or a site filter hides the shortcuts. |
| Library tabs | Open Icons from a direct link. Move to a later row, then switch to Dropcaps with the keyboard. Repeat at 200% text. | The first row starts below the controls. Focus stays on the selected tab. Hover and focus show the same samples at their labeled sizes. |
| Symbol preview | Move through the site symbols with Tab. Hover over a different symbol. | The drawing and description match the current link. The link still opens the original SVG. |
| Painting gallery | Disable scripts. At 1024, 1280 and 1440 pixels, choose two, three and four columns. Open the notes. | Each row has the selected number of works. The pictures keep their proportions. At 390 pixels the gallery uses a single column. |
| Font comparison | Pin a loaded font. Change the sample, size and family filter. Scroll, replace the pinned font and unpin it. | The same sample and size appear in both places. The filter can hide the original row. The pinned sample stays available. |
| Palette comparison | Select the same color for both roles. Try two different colors and switch theme. | Equal colors give a ratio of 1 to 1. Both the sample and the ratio use the active theme. |
| Single-choice dropdown | Open/choose; Arrow/Home/End/typeahead then Enter; Escape/Tab; reset and programmatic change | Reader-like sizing; native value/events synchronized; visible focus; disabled options skipped; native fallback without enhancement |
| Touch utility alignment | Coarse-pointer device/emulation, light/dark; compare mask centers as well as 44px target boxes | Home and theme keep the same layout/display and first icon track, including empty versus text fallback labels; ordinary navigation keeps touch sizing. Desktop zoom alone does not exercise pointer media queries |
| Shared theme | Saved/system/legacy preference, cross-tab change/clear, blocked storage | Correct palette, control name/state and icon; no exceptions |
| Print | Print preview while dark is active | Dark ink on white; no dark browser controls or invisible text |
| Chapter readers | Open the longest chapter. Search for a term, clear the search, and switch reading modes. Compare the ordered line identifiers and scene changes with the source. | Each mode shows the complete chapter through its last line. A result limit applies only to search results. |
| Catalog filters | Combine a name and a style. Switch tabs, return, and clear each filter separately. Try the longest label at 390px with 200% text. | Each tab keeps its own search. Clearing one filter preserves the others. Labels, samples and download links remain visible. |
| MTL | Mobile contents closed/open, Escape, heading choice, breakpoint change, no JS | Closed links untabbable; focus meaningful; desktop contents visible; reading survives without JS |
| MTL | Long code and widest table | Local scrolling; copy button does not cover text |
| Consensus | Empty results, reset, filter, sort, pagination, modal, export | Existing counts/data/export preserved; titled dialog and correct focus return |
| Paginated collections | Small/wide and doubled text; page turns; summary-to-detail | No internal horizontal/vertical scroll; new page starts/focuses results; all detailed fields and CSV remain available; no visible priority digit beside sort arrow |
| All tables | Initial, horizontal, vertical, and combined scroll; first and last rows | Header/body column edges match; opaque connected header band; no blank inset strip, floating row headers, disappearing divider, or doubled rules |
| Task typography | Inspect computed styles of values, labels, sorting buttons, explanations | At least 14px normal-case task labels/values and 16px prose; do not mistake nominal small-caps size for readable glyphs |
| Profile | Controls, chromosome views, report dialog, narrow comparison table | No lost information; chart geometry unchanged; labels have readable equivalents |
| Dashboard | Offline, loading, stale, valid state, unavailable fields | Truthful status; unknown is not zero; no mutation requests; hierarchy works with real content |
| Recording catalogue | Play/seek, switch/reselect, deep link, Back/Forward, skip target, modified clicks, PiP rejection, no JS | One native player; no autoplay; title/poster/duration/download stay synchronized; repeat selection preserves playback/history; unrelated fragments keep the clip; native MP4 fallback remains |
| Playback speed | Every preset, keyboard activation, native rate change, playing/paused, switch clip, narrow/200% text, no JS | Actual media rate and pressed state agree; no autoplay or seek; rate survives clip selection; buttons wrap without clipping and stay hidden without enhancement |
| Grouped recordings | Open/close worlds, extras/letter codes, deep links/history, no JS and print; quiet divider | All recordings remain linked once; current world opens without autoplay; keyboard reaches expanded links only; print includes closed worlds; no search or dedicated PiP button; divider is distinct from the masthead with no opaque backdrop |
| Solver | All four tabs, options, solve/step/cancel; offline dist | Board geometry intact; primary controls reachable; exported file works without network |
| Jekyll | Essay, home/archive, puzzle, dark mode, footnote/popups | Fresh build; correct background; long-form measure and navigation work |
| Public puzzles | Complete rules/examples through main lead-in, solve links, and grids; ordinary, example-heavy, and paired-grid pages | One PNG divider at the start of the main puzzle unit, never before an instructional example or between a lead-in/link paragraph and its grids; 126 records, exact text/links/order, and all 177 diagrams preserved (48 examples above, 129 main/reference diagrams below) |
| Puzzle boundary exceptions | Loop lead-in and Roller paired grids | Divider precedes `And here is the main puzzle:` for Loop and the first of Roller's paired main grids; no example absorbed into the main unit and no main grid stranded above |
| Puzzle sheet | Frame edge, solve controls, post-grid links, notes and reference charts | Dedicated ornament differs from masthead; no doubled top border; complete main unit inside one frame; only solver-only paragraphs form an action row; narrow/200% text does not clip controls or grids; print restores top edge |

Capture representative before/after screenshots with viewport and theme in the
filename. Record only observed results. Static tests do not establish visual
quality, keyboard correctness, or accessibility conformance. If a browser reveals
a regression, fix the smallest responsible rule; do not rebuild unrelated UI.

## Completion record

This matrix was exercised against the candidate local theme on 2026-09-05. The
observed results, demonstrated regressions, fixes, and one unavailable Jekyll
content instance are recorded in `VALIDATION.md`. Temporary URL rewrites and
dashboard fixtures were not committed.
