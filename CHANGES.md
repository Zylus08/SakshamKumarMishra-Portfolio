# Changes

Newest first. Earlier milestones are documented in the reports under `docs/`.

## 2026-12-31: Main domain and search

- Search tags, the sitemap and link previews now use `sakshamkumarmishra.cv`. `www` redirects there through Cloudflare.
- Structured data describes Saksham, the site and each article, with breadcrumbs. Unverified work is left out.
- Research, Projects and Writing have specific search descriptions, and the sitemap includes review dates.

## 2026-12-30: Cloudflare support

- Cloudflare builds from GitHub use the connected Worker's name and build the site themselves, with no dashboard settings.
- Added a Cloudflare Workers build, a deploy command and an automated check of every page and asset. See `docs/CLOUDFLARE.md`.
- Upgraded Next.js from 16.4.5 to 16.5.3, which the Cloudflare adapter requires. This also applies to Vercel.
- Unknown project, research and writing addresses now return the prebuilt 404 page.

## 2026-12-30: Project marks and scrolling

- Added a matching line-art mark for each homepage project, plus one per project category. They appear on the homepage, the Projects page and case studies, and the copper stroke draws itself on hover.
- Changing page now starts at the top instead of gliding up from the previous position.
- In-page links still glide, but keyboard focus now moves at once. Before, pressing Enter mid-glide could lose the jump.
- Articles show a thin reading-progress line in browsers that support it.
- Earlier Journey years fade in when opened, and content already on screen no longer shifts as the page loads.
- All motion is off for visitors who prefer reduced motion.

## 2026-12-30: Shorter homepage

- The homepage is about 26% shorter: 9,400px instead of 12,780px on desktop, and 13,900px instead of 18,840px on phones. See D-010.
- First Principles now opens the Engineering section, with tighter cards.
- TradeCore, FlowState and RiskLab keep large panels. RoadVision, Kamish, Project Janus and Thermodynamic Evolution are compact rows.
- "Four ways into the work" follows the projects.
- Journey entries from 2024 and 2025 sit behind "Show 2024–2025". Links from the hero strip open them.
- The homepage invitation links to the Contact page instead of repeating the form.
- Updated the tests that fixed the old layout. They still check all seven projects and all eleven milestones.

## 2026-12-30: Legibility, evidence labels and discovery

### For visitors

- Raised every visible label, tag and date to at least 11px. Some were 7px on phones.
- First Principles cards now say "Repository-reported" instead of "VERIFIED", matching the provenance ledger. Card titles line up across each row.
- Every article ends with "Keep reading": up to two related pieces. Essays and their case studies point to each other.
- The command palette also finds work by category and technology (try "Rust") and opens the résumé PDFs. The keyboard selection stays in view while scrolling. The shortcut hint reads "Ctrl K" except on Apple devices.
- "Links and citation" now has normal spacing above it.

### For search and sharing

- About, Contact, Research, Projects and Writing have their own social title, description and URL.
- The homepage's structured data links to the configured professional profiles.

### For maintainers

- Unit tests pass on a fresh clone. Two of them needed a `.tmp` folder that Git ignores.
- The PDF preview browser test waits for the page's own popup, so it also passes in Edge.
- Added `tests/milestone-5.spec.ts` and `tests/unit/discovery.test.tsx`.
- Added `CLAUDE.md`, `INSTRUCTIONS.md`, `PLANS.md`, `DECISIONS.md` and this file, plus `.claude/launch.json` for local previews.
- Corrected stale facts in `README.md`, `docs/DEPLOYMENT.md` (canonical host) and `docs/CONTENT-VERIFICATION.md` (education now matches in all four PDFs).
