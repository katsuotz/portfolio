# Project Instructions

## Project Overview

- This is Muhammad Irfan Fakhri's portfolio built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4.
- The site is statically exported with `output: 'export'`; production must not depend on a Node.js server, server actions, runtime API routes, or request-time rendering.
- Every route shares one system-aware Light/Dark preference. Non-log routes use the editorial palettes, while `/log` and its dated entries retain their legacy layout and visual treatment.
- Preserve existing portfolio copy, dates, links, analytics, and project data unless the user asks to change them.

## Package Manager and Commands

- Use Bun only. Do not use npm, Yarn, pnpm, or create their lockfiles.
- Treat `bun.lock` as the only dependency lockfile.
- Install and remove dependencies with `bun add`, `bun add --dev`, and `bun remove`.
- Prefer existing dependencies and platform APIs before adding a package.
- Common commands:
  - `bun dev` starts Turbopack on port 8081.
  - `bun lint` (or `bun run lint`) runs Bun's type-aware lint and TypeScript checks.
  - `bun lint --fix <touched-files>` applies lint fixes to specific files.
  - `bun run build` creates the static export in `out/`.
  - `bun format <touched-files>` runs `bun fmt` on only the files changed by the task.
- Do not run the repository-wide formatter in a dirty worktree unless the user explicitly requests a full formatting pass.

## Repository Structure

- `app/` contains App Router pages, layouts, metadata, and global styles.
- `components/home/` contains homepage and shared portfolio sections.
- `components/ui/` contains shared Radix/shadcn-style primitives.
- `context/` and `hooks/` contain client-side state and reusable hooks.
- `lib/` contains shared utilities; use `cn()` from `lib/utils.ts` for conditional Tailwind classes.
- `public/` contains images and static assets. Reference them with root-relative paths such as `/project/example.webp`.
- Never edit generated or dependency directories such as `.next/`, `out/`, or `node_modules/`.

## React and Next.js

- Use Server Components by default. Add `'use client'` only when browser APIs, event handlers, React state, effects, or client-only libraries require it.
- Keep client-component boundaries as small as practical and avoid sending static content through client providers.
- Use the `@/` path alias for internal imports.
- Keep TypeScript strict and avoid `any`, unsafe casts, and suppressed errors unless unavoidable and documented.
- Use `next/image` for repository images and `next/link` for internal navigation.
- Because images are statically exported with `unoptimized: true`, provide correct dimensions, responsive sizing, meaningful alt text, and native lazy loading where appropriate.
- Keep route-specific metadata in the relevant layout or metadata export.
- Do not introduce features incompatible with static export.

## Styling

- Use Tailwind CSS utilities first for layout, spacing, sizing, typography, colors, responsive behavior, and interaction states.
- Use native CSS only when Tailwind is unsuitable, such as design tokens, pseudo-elements, keyframes, complex visual effects, or third-party portal overrides.
- Keep custom component styles scoped. Prefer CSS Modules over adding component-specific rules to `app/globals.css`.
- Reserve `app/globals.css` for Tailwind setup, global tokens, resets, shared utilities, and genuinely global behavior.
- Avoid mixing Tailwind utilities with native CSS overrides for the same property.
- Avoid `!important` unless required to override an external or portaled component and no cleaner variant API is available.
- Use the monochrome paper and ink tokens in `tokens.css` for both editorial themes. Keep `design.md` and `.impeccable/design.json` synchronized with the runtime tokens.
- Keep site theme state under the shared `home-theme` storage key. With no stored override, follow `prefers-color-scheme`; do not recreate or reuse the removed `dark-mode` key.
- Preserve the existing component variants that isolate visual systems, including project `bento`/`registry` and footer `editorial`/`default` variants.
- Apply the shared editorial tokens and shell to all non-log routes. Logs share the theme state and `.dark` class but keep their own styling.
- Keep the K/O favicon synchronized with the resolved editorial theme while retaining the Light SVG as the no-JavaScript fallback.

## Design, Accessibility, and Performance

- Open the homepage with a full-screen manga hero. Keep the eyes, spark, custom wordmark, name and role together, with a labeled arrow to `#about`. Follow About with Selected Work. Preserve the shared masthead, responsive image galleries and footer.
- Avoid generic AI-template patterns such as excessive glass cards, rounded containers, gradients, glows, and scroll-triggered animation on every section.
- Use semantic HTML and preserve heading hierarchy, landmarks, skip links, labels, and descriptive accessible names.
- All interactive elements must be keyboard accessible with visible focus states. Dialogs must support focus management and Escape dismissal.
- Maintain WCAG AA text contrast and honor `prefers-reduced-motion`.
- Verify responsive behavior at 375px, 768px, 1440px, and 1920px, including horizontal overflow and text clipping.
- Prefer CSS interactions and native lazy loading. Avoid unnecessary scroll listeners, hydration, large animation libraries, or heavy visual runtimes.

## Shared Components and Content

- Check all usages before changing a shared component; `Project`, `ProjectItem`, `Footer`, `BackToTop`, and social components are used by multiple routes.
- Preserve behavior and styling of routes outside the requested scope by adding or using explicit variants rather than route-dependent hacks.
- Keep portfolio data in its existing source unless a task specifically requests a data refactor.
- External links opened in a new tab must include `rel="noreferrer"` or the appropriate safe equivalent.
- Do not change Google Analytics configuration or identifiers unless explicitly requested.

## Search and AI Discoverability

- Keep all public portfolio and log routes crawlable, indexable, and linked from the site navigation or sitemap.
- Keep `metadataBase`, canonical URLs, route metadata, `app/sitemap.ts`, and `app/robots.ts` synchronized when adding or renaming routes.
- Preserve explicit access for `OAI-SearchBot` and the wildcard crawler rule unless the user requests a visibility restriction.
- Keep JSON-LD entities and articles accurate to visible page content, including names, descriptions, dates, images, authorship, and canonical URLs.
- Use semantic headings, descriptive image alt text, and concise factual copy so search engines and answer engines can identify the page subject without relying on client-only behavior.
- Treat structured data as supporting context: do not add claims, dates, keywords, or relationships that are not represented by the page content.

## Verification

- For code or styling changes, run:
  1. `bun run lint`
  2. `bun run build`
  3. `git diff --check`
- The Next.js build currently ignores TypeScript build errors, so a successful build does not replace the required type-aware lint check.
- For UI work, manually verify the affected routes and responsive widths in addition to linting and building.
- Confirm dialogs, navigation anchors, external links, mail links, keyboard focus, and reduced-motion behavior when those areas are affected.
- There is no established automated test suite. Do not introduce a test framework unless the user requests it or the task clearly requires one.

## Deployment and Generated Output

- The deployment source of truth is `.github/workflows/deploy.yml`.
- Pushing `master` triggers the production deployment workflow, which builds with Bun and reloads Nginx.
- Do not edit deployment configuration, generated `out/` content, analytics, or server settings unless the task explicitly includes deployment.
- The existing `Dockerfile` uses a different runtime workflow and is not the source of truth for the static production deployment.
- Never expose, print, commit, or hardcode credentials, environment values, or GitHub secrets.

## Git and Change Discipline

- Preserve unrelated working-tree changes and never discard user modifications.
- Keep changes narrowly scoped to the request and avoid opportunistic refactors.
- Review `git status` and `git diff` before handing off work.
- Use semantic commit messages in the form `type: concise description`.
- Commit or push only when explicitly requested. Follow the requested scope regardless of author or session.
- Never push `master` without explicit user authorization because it triggers production deployment.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
