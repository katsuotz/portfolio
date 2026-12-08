# Portfolio

Muhammad Irfan Fakhri's personal portfolio, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4. The site is statically exported, so production is served as static files without a Node.js runtime.

## Stack

- Next.js 16 App Router with `output: 'export'`
- React 19 + TypeScript
- Tailwind CSS 4 with shadcn-style primitives (`components/ui/`)
- GSAP and Swiper for motion and carousels
- Bun as the package manager and runtime

## Getting started

```bash
bun install
bun dev
```

The dev server runs Turbopack on <http://localhost:8081>.

## Commands

| Command                | Description                                      |
| ---------------------- | ------------------------------------------------ |
| `bun dev`              | Start the Turbopack dev server on port 8081      |
| `bun run build`        | Build the static export into `out/`              |
| `bun run lint`         | Type-aware Oxlint + TypeScript checks            |
| `bunx oxfmt <files>`   | Format changed files with oxfmt                  |

## Structure

- `app/` — App Router pages, layouts, metadata, and global styles
- `components/home/` — homepage and shared portfolio sections
- `components/ui/` — shared Radix/shadcn-style primitives
- `context/` and `hooks/` — client-side state and reusable hooks
- `lib/` — shared utilities, including `cn()` for Tailwind classes
- `public/` — static assets referenced with root-relative paths