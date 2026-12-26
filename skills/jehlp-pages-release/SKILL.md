---
name: jehlp-pages-release
description: "Prepare a reviewed jehlp.net GitHub Pages update across the theme and site repositories while preserving routing and generated assets."
---

# jehlp-pages-release

Read site-theme/docs/REPOSITORIES.md, the current repo's remote, branch, git status, Pages workflow/settings, CNAME if present, and generator scripts. Confirm the actual destination: site maps to jehlp/JWsite, and ngu-idle-bot maps to JWKNT/ngu-idle-autopilot in the supplied snapshot. Folder names do not prove hosted paths.

For a site-wide request, list the current owner repositories with Pages enabled. Read each Pages destination, branch and deployment workflow. Check each public root for a redirect or an independent interface. Compare the list with the homepage directory. One project can own several pages, and a media repository can redirect to a catalog. Keep the owner’s exclusions.

The homepage builds its index from the published sites. Release shared dependencies before their consumers. After the consumers deploy, check the homepage workflow, the source commit in search-coverage.json and a real search. Keep the generated index out of the commit. If a checkout has unrelated edits, use a clean copy of the publishing branch.

Preserve existing user work. Use an explicit file list per repo; never git add -A across the desktop bin directory. Build from authored sources, include tracked generated outputs, and review git diff --check. Do not commit local credentials, runtime game state, preview URL rewrites or stale _site output. Theme skills are maintained in site-theme and versioned with its source.

Before a shared v2 release, review available consumers outside the archive, including reader surfaces, and confirm local candidates passed relevant QA. Publish new PNG marks and component assets before their consumers reference them. Consumer code using new CSS tokens should keep fallback values so release order does not blank the UI. Identify the theme commit, affected consumer commits and rollback commits; rebuild embedded exports, including their PNG identities, where needed.

Prepare a concrete release plan and commits. Push or deploy only when included in the user's current authorization; a local preparation request does not authorize publication. Before a push, check the link preview of each new or changed page with `node <site-theme>/tools/check-embeds.mjs <files>`. After an authorized deploy, verify the actual public routes, stylesheet/script asset responses, canonical metadata, the link previews (`check-embeds.mjs https://jehlp.net/<site>/ --crawl`) and a representative interaction. If routing ownership is unclear, report the precise unresolved setting rather than guessing or rewriting remotes.

For a review of many sites, check local HTML first. Use one public check at a time.
Give `--crawl` a project directory such as `https://jehlp.net/puzzles/`. Home links stay outside that directory.
Use explicit URLs for individual pages. A crawl from `https://jehlp.net/` can reach every linked project.
If the server returns HTTP 429, stop public checks and wait before you resume.
Use a single set of results across parallel reviews.

## Original technical writing

For original prose, use `jehlp-technical-writing` and `docs/WRITING-STYLE.md`.
Apply ASD-STE100 Issue 9 to explanations, instructions, help, and interface text.
Preserve translated and reader text, quotations, NDB fiction and item descriptions, and exact technical meaning.
Review generated outputs and accessible names after a text change.
