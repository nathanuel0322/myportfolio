---
name: grammar-check
description: Spelling and grammar check of this repo's changes with the copycheck CLI, fixing the real mistakes. Run it when the user types /grammar-check, and before every commit, push or deploy (`npm run deploy` publishes the site).
argument-hint: "[paths | all]"
---

# /grammar-check

Checks spelling (cspell, with the word list in `cspell.json`) and grammar (LanguageTool) with `copycheck`, then fixes
what's actually wrong. The git hooks in `.githooks/` run the same check, warning only, on every commit and push, and
`predeploy` runs it over `src` and `index.html` before `npm run deploy`. This command is the step that fixes what
they find.

1. **Pick the text to check.**
   - With paths: `copycheck <paths>`.
   - With `all`: `copycheck src index.html README.md CLAUDE.md`. Save the output to the scratchpad.
   - With no arguments: everything not yet on GitHub, `copycheck --since origin/master`. Run `git fetch` first if
     `origin/master` might be stale.
   - If `copycheck` isn't installed (it lives in `~/SideWork/copycheck`), say so and stop.
2. **Spelling.**
   - Fix real typos in the source.
   - Add correct names, places and terms to `cspell.json` `words`, sorted alphabetically.
   - Add a pattern to `ignoreRegExpList` for IDs and hashes. Never put them in `words`.
3. **Grammar.**
   - Fix clear mistakes in user-facing copy: missing hyphens in compound adjectives, a/an, apostrophes, doubled
     words, wrong word forms.
   - List optional style suggestions for the user instead of applying them, unless the text is Claude's own
     wording that it is about to commit.
   - Ignore hits on code, CSS or text pulled out of markup.
   - **Accepted false positives, never "fix" them:** `NextJS` / `NodeJS` and a missing space after a period in
     `src/projectarr.ts` `description` strings, since `.` splits bullets there (see CLAUDE.md). The a/an hit on
     CLAUDE.md's `Buttons.tsx` line comes from stripped markup.
4. **Recheck** the touched files with `copycheck <files>` until only accepted hits remain, then run `npm run build`.
5. **Report** what you fixed, and which suggestions you left and why. Fixes go in the commit being made, or in their
   own commit when the check runs on its own. Don't push or deploy unless the user asked.
