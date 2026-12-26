---
name: jehlp-site-design
description: "Design or improve jehlp.net pages using the shared visual language while preserving each project’s reading, comparison, or working surface."
---

# jehlp-site-design

Read the owning repository's AGENTS.md and the theme's PHILOSOPHY.md and docs/DESIGN-SYSTEM.md. Locate site-theme beside the current repo, or resolve this skill's real path to its owning site-theme checkout.

Start with a desktop view of the real content at 1440 × 900. Check the same task at laptop width. Keep a readable line length. Use spare width for the material the reader needs at the same time. For example, put paper links beside the tour, or let two font previews share a sample. Leave space empty when it has no useful content.

For a directory, count the links in each group. Let a long group span rows beside shorter groups. Keep the order of the links in the HTML and on the screen the same. Keep the owner’s introduction and human mark intact. On narrow screens or with enlarged text, let the columns stack. Use the available column width in rem for the breakpoint when a fixed viewport test would squeeze the text.

Identify the primary task and choose the surface around it: reading, reference, collection, live monitor, chart exploration, or puzzle workspace. Put the real material or controls in the first useful viewport. Use the Readers reference: Wrenfold Text for reading and article headings, Georgia for controls, bold Palatino for interface headings and monospace for values. Retain paper/charcoal modes, restrained blue, square controls and quiet rules; do not impose a card grid or marketing hero.

Give every page a link preview: the tags in docs/COMPONENTS.md, with the site's card from v2/cards or the page's own picture, and check it with tools/check-embeds.mjs. Keep useful local navigation and downloads with the project. Put the Home door beside the theme dial in the header. Include the link in the HTML so it also works without scripts. NDB Idle is exempt. For a masthead, use the shared identity contract in docs/COMPONENTS.md: a relevant transparent PNG from v2/marks as img.site-mark, 32px, empty alt—not Unicode or emoji. Keep identity separate from data colors.

Add no footer, no subtitle under a heading, no kicker and no line of counts or dates that sums up the page (decision 044). Put source links, credits and licence notices in the README. Give every control a label, and hide it with `.sr-only` when the control explains itself, such as a search field with a placeholder or a menu that shows its choice.

Use margins for meaningful context and comparison; remove unexplained number gutters, oversized gaps and empty hero space. Remove duplicate headings, redundant controls in the same context and obvious instructions, but retain uncertainty, provenance, privacy boundaries and actionable state text. A puzzle's PNG-centered divider belongs at the start of its main puzzle unit, after complete rules and worked examples. Keep the unit's lead-in, solve links and grids together below it; identify the boundary by meaning, not the first image. Use the puzzle transition contract in docs/COMPONENTS.md for explicit exceptions and preserve all source content/order.

For a wide puzzle page, keep the complete rules and examples in the first column. Put the complete solve sheet beside them. Stack the two in source order for a narrow page and for print. Check that a grid remains large enough to read.

Give the puzzle transition a small ornament distinct from the masthead logo. When the grid and solve links feel detached, one thin, square-edged sheet may enclose the complete main unit, using the divider as its top edge. Keep examples outside and original diagram colors intact; avoid shadows and excess inset. Group only verified solver-only content into an action row, preserving post-grid links and notes in source order.

Justify text by default. The shared base justifies and hyphenates paragraphs and `.prose` list items. Do not set paragraphs back to left alignment. Headings, controls, tables, code and captions keep their own alignment. A container that centers its text must center its paragraphs explicitly, as `.empty-state p` does.

Inspect existing layout and CSS ownership before editing. Aim for 18–20px for long passages, 1rem for dense reference text, .875rem for controls and .75rem for metadata. These are design targets. Judge dense chart marks separately instead of shrinking all labels or changing board geometry. Ordinary single-choice selects adopt data-ui-select; retain richer grouped VN chapter browsers. Choose compact paginated rows with detail or an overflowing comparison matrix, not pagination plus an internally scrolling two-axis table.

Make a representative improvement, then extend only the proven pattern. Keep data, ranking, scientific interpretation, puzzle logic and bot policy outside a visual change. Record the actual reusable decision in site-theme/docs/DECISIONS.md and the shipped scope in docs/CHANGELOG.md. Use docs/QA-MATRIX.md to choose checks proportional to the change; do not report unperformed browser checks as passed.

## Original technical writing

For original prose, use `jehlp-technical-writing` and `docs/WRITING-STYLE.md`.
Apply ASD-STE100 Issue 9 to explanations, instructions, help, and interface text.
Preserve translated and reader text, quotations, NDB fiction and item descriptions, and exact technical meaning.
Review generated outputs and accessible names after a text change.
