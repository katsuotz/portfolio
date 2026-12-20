---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/home/banner.tsx","components/home/project.tsx","components/home/project-item.tsx"]
---

## Scope

Homepage portfolio. Visitor mode: Experience. Engineering leaders, recruiters, and collaborators should recognize Muhammad Irfan Fakhri as the software engineer behind Katsuotz and find a clear path to About and Work.

## Direction contract

THESIS: Open with a full-screen manga composition that introduces the person behind the work. Lead into About, then show the products in an open gallery.

OWN-WORLD: Expressive monochrome illustration, a custom Katsuotz wordmark and four-point sparks connect the hero to the masthead. Keep project screenshots in their original colors.

REFERENCE: Use the existing manga eyes and the spark in the O as the source for print textures, framing and motion.

STORY: Visitors follow the About arrow to the introduction, browse four selected projects beginning with Shieldbase AI, then scan experience, education, recognition, skills, photography, and contact links.

FIRST VIEWPORT: The masthead and hero fill the viewport. Keep the name, wordmark, role and labeled About arrow legible as one composition. Frame the identity with eyes on wide screens and stack the artwork above it on narrower screens. Preserve the complete illustration and identity with reduced motion.

FORM: Selected work uses a compact `clamp(2.2rem, 5vw, 4.5rem)` heading with its projects link on the same row, description beneath, and four project entries in a two-column desktop grid beginning with Shieldbase; each entry uses image, title, concise caption, and factual metadata without an enclosing filled card. Education, recognition, and skills remain plain grouped lists. Selecting a project opens its existing accessible details dialog.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Contracts

Keep factual content, project records and order, existing navigation and anchors, shared theme state, static export, and keyboard accessibility. Reuse the repository's original project screenshots and three photography previews.
