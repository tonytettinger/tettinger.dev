# Design — tettinger.dev

## Principles
- Preserve the existing portrait, typography, gradient and Projects/Articles navigation.
- Show recent work beneath the introduction so the homepage offers a useful next step.
- Represent the owner's confirmed stack with stationary, labeled icons.

## Tokens
Use existing Chakra theme tokens: `gray.900` for the portrait overlay, `linkColor` for links, `sm`/`md`/`lg`/`xl`/`2xl` typography, and spacing `2`, `4`, `6`, `8`. Existing site colors and fonts remain defined in `src/@chakra-ui/gatsby-plugin/theme.js`.

## Layout
The shell keeps `auto 1fr auto` grid rows and a full-viewport minimum height. The footer stays at the bottom of short pages and follows content on long pages. The homepage adds two recent summarized entries below the introduction, stacked on mobile and in two columns from `md`.

## Components
- Article photo credits: optional MDX credit fields render as a linked `xs` caption beneath the hero image in `whiteAlpha.700`, rather than a full-size article paragraph.
- Project images: preserve the original shared `maxH="120px"` thumbnail sizing, rounded corners and shadow for every project, including Visit Budget. Do not expand project images to full width or introduce project-specific sizing branches.
- Footer: centered copyright followed by a wrapping row of Privacy notice and Analytics settings. Explicit paragraph margins override the inherited left-alignment rule.
- Latest: newest two dated, summarized articles/projects from the existing MDX source; article links open their own routes and projects link to Projects. Omit the section when no entries qualify.
- Stack overlay: TypeScript, React, Python and Claude, confirmed 2026-12-02. Use fixed icons with accessible names and hover titles; no looping motion. Claude SVG sourced from https://github.com/simple-icons/simple-icons/blob/develop/icons/claude.svg (Simple Icons, CC0).

## Interaction and accessibility
Keep existing link focus and hover behavior and the consent controls. Stack icons convey names through accessible labels without requiring animation or hover. Preserve semantic heading order: one homepage h1, Latest h2, entry titles h3.
