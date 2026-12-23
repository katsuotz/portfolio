# Portfolio

Muhammad Irfan Fakhri's personal portfolio, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4. The site is statically exported, so production is served as static files without a Node.js runtime.

## Stack

- Next.js 16 App Router with `output: 'export'`
- React 19 + TypeScript
- Tailwind CSS 4 with shadcn-style primitives (`components/ui/`)
- GSAP and Swiper for motion and carousels
- Bun 1.5.0 for package management, runtime, linting, and formatting

## Getting started

```bash
bun install
bun dev
```

The dev server runs Turbopack on <http://localhost:8081>.

## Commands

| Command                      | Description                                 |
| ---------------------------- | ------------------------------------------- |
| `bun dev`                    | Start the Turbopack dev server on port 8081 |
| `bun run build`              | Build the static export into `out/`         |
| `bun lint`                   | Run type-aware lint and TypeScript checks   |
| `bun lint --fix <files>`     | Apply lint fixes to selected files          |
| `bun format <files>`         | Format selected files with `bun fmt`        |
| `bun format --check <files>` | Check formatting without writing changes    |

Lint and format settings live in `bunfig.toml`. Omit the file paths to run a command across the project.

## Structure

- `app/` — App Router pages, layouts, metadata, and global styles
- `components/home/` — homepage and shared portfolio sections
- `components/ui/` — shared Radix/shadcn-style primitives
- `context/` and `hooks/` — client-side state and reusable hooks
- `lib/` — shared utilities, including `cn()` for Tailwind classes
- `public/` — static assets referenced with root-relative paths
