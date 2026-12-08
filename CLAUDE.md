# myportfolio

React + Vite + TypeScript portfolio site, deployed to GitHub Pages via `gh-pages` (`npm run deploy`), hosted at nathanuel0322.github.io/myportfolio/.

## Commands
- `npm run dev` — start dev server (Vite, port 5173)
- `npm run build` — production build
- `npm run deploy` — build + publish `dist/` to GitHub Pages

## Workflow
The repo has a single maintainer, so don't open pull requests. Work on a branch if you like, then merge it into `master` and push.

## Content data pattern
Project/experience content lives in `src/projectarr.ts` as typed arrays (`projects`, `homelabProjects`, `experiences`), consumed by `src/components/MyHomelab.tsx` and `src/components/Experience.tsx`. Don't hardcode copy in components — edit the arrays instead.

- `description` strings use `.` as a bullet-item delimiter (split into `<li>` items).
- `|text|` marks a highlighted span within a bullet (alternating segments render as `highlighted` / `highlighted-white`).
- Because `.` splits bullets, names containing dots must be written without them (`NextJS`, `NodeJS`, not `Next.js`).
- `projects[0]` is the "Featured Project" card in `mywork.tsx`; its image grid comes from that project's `screenshots` array, so give a project `screenshots` before moving it first.
- `link1` must be a public URL that actually loads, and `sourceCode` must be a public repo (a private repo 404s for visitors). With neither, set `inprogress: true` to show an "In Progress" label, or the card shows no button.
- `src/components/Buttons.tsx` renders an `<a target="_blank">` when it has a link and a plain `<span>` for "In Progress"/no link; use it for project and source-code links rather than `window.open` buttons.
- The `<noscript>` fallback in `index.html` duplicates the content for crawlers; update it when the arrays change.

## Navigation
- Section links are listed twice: in `Header.tsx` (desktop) and `TemporaryDrawer.tsx` (mobile drawer). Keep them in sync, and use `<a href="#id">` with `preventDefault` + smooth scroll, not clickable divs.
- The desktop nav only shows at ≥1440px (`header.css`); below that the drawer button is used. Six links + "Contact me" don't fit on one row any narrower — re-check the breakpoint if adding a link.

## File-name case
Several component files are lowercase (`mywork.tsx`, `aboutmeskills.tsx`, `specialized.tsx`, `contactme.tsx`, `topblock.tsx`). Import them with the exact on-disk case: macOS ignores case, so mismatches build locally but break on Linux.

## Animation
Import from `@react-spring/web`, not the `react-spring` umbrella package — the umbrella package pulls in unused `@react-spring/native` (React Native/Metro/Jest toolchain) as a transitive dependency, which was the source of most npm audit / Dependabot findings (fixed in `5f7d88c`).

## Homelab content
The "My Homelab" section is sourced from `../homelab` (a separate private repo). That repo's CLAUDE.md marks certain files/facts as secret (IPs, hostnames, tokens, internal file paths) — never copy those into this public repo. Only general, non-sensitive descriptions of services/architecture belong here.

## Dependency vulnerability history
- `esbuild` (GHSA-67mh-4wv8-2f99, dev-server request forgery) — fixed in `a9b5449` by bumping `vite` ^4.5.5 → ^6.4.3 (pulls esbuild 0.25+); `@vitejs/plugin-react` and `vite-plugin-svgr` bumped alongside for compatibility.
- `js-yaml` (CVE-2026-59869/59870, quadratic-CPU DoS via YAML merge keys) — fixed by `npm audit fix` plus removal of the `react-spring` umbrella package's React Native toolchain in `5f7d88c`, which was the other source of the vulnerable 3.x line.
- Tailwind v3 build chain (`chokidar`/`braces`/`micromatch`/`fast-glob`, then the only open Dependabot alert): fixed by migrating to Tailwind v4 (`tailwindcss` ^4 + `@tailwindcss/vite`), which drops `postcss`/`autoprefixer` and the v3 file watcher/glob dependencies.
- `cross-spawn` (GHSA-ghv9-86vm-4v8m, Dependabot #165, critical; Windows batch-file command injection), dev-only via `eslint-plugin-react-hooks` → `eslint` 8: fixed by `npm audit fix` (7.0.6 → 7.1.2, lockfile only).
- `glob` (GHSA-c6wh-w8c3-cv3g, Dependabot #166, moderate), dev-only via `eslint` 8 → `flat-cache` 3 → `rimraf` 3: fixed in `411af1e` by moving to eslint 9; the unused eslint setup (no lint script, config needed an uninstalled TS parser) was then removed entirely.

## Known remaining vulnerabilities
None. `npm audit` reports 0 vulnerabilities. `fast-glob`/`micromatch`/`braces` are still in the tree via `gh-pages` → `globby`, at patched versions.

## Tailwind v4
- Tailwind v4 is wired in through `@tailwindcss/vite` in `vite.config.ts`. There is no `tailwind.config.js` or `postcss.config.js`; the config is CSS-first, in `src/index.css` (`@theme` holds `--color-custom_yellow`).
- Preflight is deliberately not imported. The v3 setup never loaded `@tailwind base`, and the handwritten CSS depends on browser defaults. Importing `tailwindcss` in full would pull preflight in.
- `tailwindcss/utilities.css` is imported without a layer, so utilities keep v3's cascade against the unlayered custom CSS. Layered utilities would always lose to it.
- Important modifiers use the v4 trailing form (`bg-black!`, not `!bg-black`).
- Before/after Playwright screenshots (full page at 375/1024/1440 px, plus the mobile drawer) matched pixel for pixel. The only difference was the frame shown by the animated widgie GIF.

## Spelling and grammar

`copycheck` (`~/SideWork/copycheck`) checks user-facing text with cspell and a local LanguageTool server. `.githooks/pre-commit` and `.githooks/pre-push` run it on the staged lines and on the commits being pushed (tracked hooks: `git config core.hooksPath .githooks` on a fresh clone). `predeploy` runs it over `src` and `index.html`, since `npm run deploy` publishes from a separate gh-pages clone and skips the push hook. All three only warn. Before committing, pushing or deploying copy changes, run `/grammar-check` (`.claude/skills/grammar-check`) and fix real mistakes. Proper nouns go in `cspell.json`. Accepted false positives: `NextJS`/`NodeJS` and "no space after period" in `projectarr.ts` descriptions (the `.` bullet delimiter).
