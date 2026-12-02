# Changelog

## 2026-12-02

### [feature] Add AudiTrace and Visit Budget, refresh the homepage
- What: Publish the AudiTrace hackathon article and Visit Budget project, with preview images and a homepage Latest section.
- Why: Show recent engineering work while preserving the existing site design and thumbnail sizes.
- How: MDX supplies the new content and image metadata. `index.tsx` lists the two newest summarized entries and uses fixed TypeScript, React, Python and Claude icons. `Layout.tsx` centers the footer; `ArticleTemplate.tsx` renders subtle photo credits.
- UX: Readers can discover the new work from the homepage, read the hackathon result and follow its GitHub/LinkedIn links, or find Visit Budget on the Chrome Web Store.
- Practices:
  - `blogposts/almedia-hackathon/index.mdx` links its sources and records the stock-photo credit.
  - `PostList.tsx` retains the original shared 120px image cap with no project-specific sizing.
- Plan: docs/plans/live-site-improvements/

## 2026-10-04

### [feature] Preserve the live design and add optional analytics
- What: Keep the existing portfolio design, improve static SEO and add explicit analytics consent with a privacy notice.
- Why: The redesign moved away from the owner's preferred site, and analytics previously loaded without a choice.
- How: `postProvider.tsx` renders content during the build; `Seo.tsx` supplies page metadata. `AnalyticsConsent.tsx` gates `analytics.ts`, replacing the unconditional Gatsby analytics plugin. `privacy.tsx` explains hosting, consent and contact processing.
- UX: Visitors can allow or reject equally, revisit Analytics settings, and withdraw consent. Existing page URLs and content remain available.
- Practices:
  - `scripts/check-built-site.mjs` checks generated content and metadata and rejects injected Google script tags before consent.
  - `scripts/check-analytics.mjs` verifies expired permission fails closed and preserves Google's required command format.
