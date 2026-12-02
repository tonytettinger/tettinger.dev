# Plan: Improve the live site incrementally
PRD: docs/PRD.md; current scope amended by the user's 2026-10-04 request
Status: complete · 2026-12-02 — reviewed changes authorized for production
Repo: git@github.com:tonytettinger/tettinger.dev.git
Branch: codex/live-baseline-improvements
Delivery: user authorized production deployment on 2026-10-04; push the restored baseline and SEO/privacy changes to the existing Netlify production branch after verification.
Stack: Gatsby 4, React 17, Chakra UI, Git-authored MDX, Netlify
Constraints: retain the live design, portrait, Projects/Articles naming and existing URLs. No v2 redesign, new taxonomy, framework migration, or invented first-person experience.
Recovery: v2 is preserved at 0660b6f on codex/archive-v2-2026-10-04 and master. Baseline is df17f644cc513b27eef01187eef9886ff5e76820.

## Phase 1 — Restore the live baseline
Status: done · 2026-10-04 · df17f64
Checkpoint: no
- Does: Preserve v2 on a backup branch and start the current branch at the live-site baseline. Rebuild locally.
- Stories: preserve the existing visual identity and routes.
- Files: historical checkout; no source edits.
- Test: production build and browser comparison against the live homepage.
- Commit: existing baseline `df17f64`; no synthetic rollback commit needed.
- Rollback: switch to codex/archive-v2-2026-10-04.

## Phase 2 — Improve SEO without redesigning
Status: done · 2026-10-04
Checkpoint: yes — existing pages retain their design and URLs while generated HTML contains their content and distinct metadata.
- Does: Render existing queried content synchronously, add page-specific metadata and canonical URLs, social previews, appropriate page headings and 404 noindex. Preserve existing content.
- Stories: search engines and visitors can discover the existing pages without waiting for client effects.
- Files: .gitignore, src/providers/postProvider.tsx, src/components/Seo.tsx, src/components/Layout.tsx, src/components/ArticleTemplate.tsx, src/components/PostList.tsx, src/pages/*.tsx, scripts/check-built-site.mjs, package.json, this plan. Each page owns its metadata so the shell cannot leave a homepage canonical on the 404 page.
- Test: one generated-site regression script for static content and metadata; production build; TypeScript; browser homepage/article navigation. No appearance unit tests.
- Commit: `fix(seo): render live-site content and page metadata at build time`
- Rollback: revert the phase commit.

## Phase 3 — Privacy information and analytics behavior
Status: done · 2026-10-04 — explicit opt-in implemented and verified; production deployment authorized
Checkpoint: yes — privacy page is reachable from all pages and optional analytics behavior matches the user's choice.
- Does: Add a factual privacy notice covering hosting, contact and the chosen analytics behavior. Remove Google Analytics if selected, or gate loading behind explicit opt-in with withdrawal. Verify the hosting facts and avoid claiming blanket legal compliance.
- Stories: visitors can understand data processing and control optional analytics.
- Files: gatsby-config.ts, package.json, package-lock.json, src/pages/privacy.tsx, src/components/Layout.tsx, src/components/AnalyticsConsent.tsx, src/analytics.ts, scripts/check-built-site.mjs, README.md, CHANGELOG.md, docs/deploys.log, this plan.
- Test: built HTML check and live browser checks of network, storage and consent choices as applicable.
- Commit: `feat(privacy): document and control website data processing`
- Rollback: revert the phase commit.

## Phase 4 — Add hackathon and Visit Budget content
Status: done · 2026-12-02 — author reviewed content and authorized production deployment
Checkpoint: yes — AudiTrace can be read through Articles and Visit Budget through Projects, reviewed locally before publication.
- Does: Add an AudiTrace hackathon article grounded in its repository and a Visit Budget project grounded in its Chrome Web Store listing. Personal role, team credits and release anecdotes remain optional author input. Preserve the existing movie entry; removing it is outside this request.
- Stories: readers can evaluate recent, specific engineering experience.
- Files: blogposts/almedia-hackathon/index.mdx, blogposts/visit-budget/index.mdx; this plan. No template or query changes are needed.
- Test: production build, generated article content and metadata checks, live article navigation and outbound link inspection.
- Commit: `feat(content): share hackathon and Visit Budget engineering experience`
- Rollback: revert the phase commit; Git preserves removed movie content.

## Phase 5 — Homepage review adjustments
Status: done · 2026-12-02 — author reviewed layout and authorized production deployment
Checkpoint: yes — latest content, confirmed fixed stack icons and centered footer are visible locally.
- Does: Keep the footer at the bottom, center copyright and group utility links. Add the two newest summarized projects/articles beneath the introduction. Replace floating frontend logos with TypeScript, React, Python and Claude, confirmed by the user.
- Files: src/pages/index.tsx, src/components/Layout.tsx, src/providers/postProvider.tsx, src/types/index.ts, static/icons/claude.svg, docs/DESIGN.md, this plan.
- Test: production build, existing checks and browser verification of homepage links, icon labels and footer alignment at desktop/mobile sizes.
- Commit: `feat(home): surface latest content and refresh stack icons`
- Verification: production build, TypeScript, source lint, generated-site checks and analytics checks passed. Browser verified both Latest links, four accessible stack labels, centered copyright at desktop and 390px mobile widths, stacked mobile entries and no horizontal overflow. Viewport reset after verification. No push or deployment.

## Pending information
- Visit Budget banner review: user requested the logo inside the image, on its left side. Edited the banner asset as `visit-budget-banner.png` using the existing product logo and supplied screenshot. Shared project thumbnail sizing remains unchanged; no separate logo component was added.
- AudiTrace editorial review, 2026-12-02: removed the long dash, reduced rhetorical language and bold emphasis, and removed the repetitive concluding paragraph. Photo attribution now uses the existing MDX credit fields as a subtle linked caption below the image; source/license remain recorded here.
- Project image correction, 2026-12-02: user clarified that original fixed thumbnail sizing must be preserved. Restored shared `maxH="120px"` in PostList for all projects, including Visit Budget, with no full-width or slug-specific override. Supersedes the earlier full-width interpretation.
- Product previews updated 2026-12-02: Visit Budget uses the author's 1200×626 PNG of the exhausted-budget screen, rendered full width without the inherited 120px cap. AudiTrace uses an illustrative financial-review photograph by Bia Limova: https://www.pexels.com/photo/financial-analysis-with-calculator-and-documents-33175651/. Pexels License checked 2026-12-02: https://www.pexels.com/license/ permits free website use. Source and license credit included in the article. The author explicitly chose stock imagery instead of an AudiTrace screenshot. Added the supplied LinkedIn post URL; LinkedIn content was not accessible for independent verification.
- Optional author input: hackathon team credit, individual role and lessons, plus Visit Budget development/release experience. Drafts use sourced project facts without inventing personal anecdotes.
- Analytics preference: explicit opt-in, confirmed 2026-10-04. Public privacy contact: tettinger.dev@gmail.com.
- Netlify hosting facts were checked against its privacy and data-protection pages. Google Analytics server-side retention still needs owner verification; the notice distinguishes it from the site’s configured cookie lifetime.

## Source material
- AudiTrace repository, read 2026-12-01 at `091bed9f94d4ba1b42ea0b146b16b8bd022c24c2`: https://github.com/tonytettinger/almedia-hackathon. README reports Cortea track winner and second overall at {Tech: Europe} × Almedia Hackathon — The Summer Lock-In. README and MVP document differ on verifier status; the current README describes the verifier as shipped. The article follows the README and avoids undocumented performance claims.
- Visit Budget listing re-read 2026-12-01; version remains 1.1.0, updated 2026-09-15. Article date is the writing date, not the event or extension release date.
- Visit Budget store listing, read 2026-10-04: https://chromewebstore.google.com/detail/visit-budget/mdpmalceofmkoefkfmfcggkcjigapjpa
- Version 1.1.0, updated 2026-09-15. Visit budgets, active-time budgets, permanent blocks, delayed/code-confirmed timed overrides, optional per-site permissions; local data with no analytics or telemetry according to the listing. These are product facts, not a substitute for the author's experience.
- No Atlas exists on this baseline; no documentation site is being introduced for this change.

## Verification at the SEO checkpoint
- Restored baseline and updated production builds both passed (Node 22.14.0; telemetry disabled and temporary XDG config for this local sandbox).
- `npm run test:built-site`: passed; one regression script checks five pages' generated content, metadata, heading hierarchy and sitemap, plus the 404 noindex behavior.
- `tsc --noEmit`: passed. `eslint --ext .ts,.tsx src`: passed. The broader inherited lint configuration still includes generated output; it was not weakened or expanded in this phase.
- Browser: homepage retains the portrait and original text; Projects contains Xentral; Articles opens the existing article and shows its own title/canonical and one h1.
- Evidence: /tmp/tettinger-restored-verification/home.png and article.png.
- No remote push or deployment. Privacy and new articles remain pending the inputs above.

## Verification at the privacy checkpoint
- Production build, TypeScript and scoped source lint passed. Generated-site and analytics regression checks passed.
- Browser: initial/rejected pages contain no Google script; permission persists across reloads; allowing loads the tag; privacy navigation retains permission; withdrawing reloads without Google scripts.
- Mobile: at 390 × 844, both consent choices and the privacy link remain readable and usable.
- Browser automation exposes DOM but not cookie/network storage inspection; cookie deletion is implemented for host-only and parent-domain GA cookies. No claim of inspecting the Analytics account's data collection or retention settings.
- Google requires an Arguments object for its command queue. The vendor adapter has one documented lint exception and a regression assertion; rest arrays are incompatible.
- Published: commit `86e0610ee5be1146a2913c34cef8d485e04bfa0f`, Netlify deploy `6ac27c6f269dfa00070a249a`, 2026-10-04 16:20:16 UTC. Netlify reports ready with no error.
- Production browser verified initial rejection, persisted choices, acceptance, privacy navigation and withdrawal. Google scripts remain absent before consent and after withdrawal. Screenshot: `/tmp/tettinger-consent-verification/live.png`.

## Verification at the article checkpoint — 2026-12-01
- Production build passed with the existing macOS watcher permitted outside the filesystem sandbox. The sandboxed attempt failed before content compilation with `Error starting FSEvents stream`; no application changes were needed.
- TypeScript, scoped source lint, article formatting, generated-site checks and analytics regression checks passed.
- Additional disposable assertions passed for both new articles: listing links, page titles, canonical URLs, source links, sitemap entries and exactly one h1. An initial assertion omitted the existing SEO title suffix; correcting the assertion required no site change.
- Browser: clicked each new article from Articles on the built site at http://127.0.0.1:9000/articles/. Asserted the hackathon result and content heading, and the Visit Budget override description and heading. Both rendered in the existing design; screenshots captured in the browser tool output.
- No mobile-specific verification or extension/AudiTrace runtime testing was performed. These are sourced articles, not claims that either external project was retested.
- Local drafts are ready for author review; personal role, team credit and development anecdotes can be added when supplied. No publication performed.

## Review adjustment — Visit Budget belongs in Projects
- User requested Visit Budget as a project on 2026-12-01. Changed its existing MDX category to `projects` and order to `0`, placing it first in Projects. AudiTrace remains an article.
- Projects renders full project descriptions inline; Visit Budget does not need a separate article route.
- Verification passed: production rebuild, existing generated-site checks, disposable category/source-link assertions and browser reload confirming Visit Budget first on Projects. Local changes only.
