# Decisions

Choices that shape the site, newest first. Add an entry when a future editor could reasonably undo the choice by accident. Mark an old entry "Superseded by D-xxx" instead of deleting it.

D-001 to D-005 were made in earlier milestones and are summarised here from `docs/`. D-006 to D-014 were made on 2026-12-30.

## D-015: The main domain is the canonical host

`https://sakshamkumarmishra.cv` is the official address in search tags, structured data, the sitemap and link previews. Made on 2026-12-31, when the domain moved to Cloudflare.

**Redirect:** a Cloudflare Redirect Rule sends `www` to the same page on the main domain. It needs the proxied `www` DNS record, and neither is managed by this repository.

## D-014: Cloudflare copies use OpenNext

The site can also run on Cloudflare Workers through `@opennextjs/cloudflare`, which wraps the normal Next.js build.

**Why not vinext:** Cloudflare recommends it for new projects, but it was in beta and replaces the Next.js build with Vite. OpenNext keeps one build for both hosts.
**Cost:** it needs Next.js 16.5.2 or later, so the project moved from 16.4.5 to 16.5.3. OpenNext does not fully support Windows, though the build works there.
**Unknown addresses:** `dynamicParams = false`, because Workers cannot read the content folder to render them.
**Revisit when:** vinext leaves beta.

## D-013: Keep the original SKM initials

The logo stays as the linear S, K and M with a copper baseline, in the header, footer and icon files.

**Considered:** a framed sigmoid S that matched the project marks and was clearer at 16px. The owner preferred the original initials.
**Keep in step:** `src/components/brand-mark.tsx` and `scripts/generate-identity.mjs` hold the same drawing, and a unit test compares them.

## D-012: Smooth scrolling without a scroll library

Scrolling stays native. In-page links glide (the header sets `data-glide` for the length of one jump), page changes start at the top, and articles show a thin progress line driven by CSS.

**Why:** libraries that take over the wheel add weight and can fight trackpads, keyboards and assistive technology.
**Not global:** `scroll-behavior: smooth` on every scroll also animated keyboard focus, and a link followed during that glide was lost about half the time in testing.
**Reduced motion:** all of it is off when the visitor asks for less motion.

## D-011: One family of project marks

Marks are line drawings on a 48px grid with neutral structure and one copper gesture. Eleven homepage projects have their own; every other project uses its category's mark.

**Why:** three unrelated art styles stood in for project identity. The marks are illustrations and carry no data.
**To add one:** add an entry to `projectMarks` in `src/components/project-mark.tsx`, keyed by slug.

## D-010: Compact homepage

Engineering opens with First Principles, then three large project panels, four compact rows and the career pathways. Journey folds every year before the latest. The contact form is on the Contact page only.

**Why:** the page was 12,780px tall at 1440px wide, with the strongest engineering work below seven other panels. It is now about 9,400px.
**Whole years fold, not descriptions:** some descriptions carry caveats, such as "not direct employment with ISRO", that must appear with their title.
**Hero strip:** entries in a folded year link straight to their milestone, which opens the fold.
**Cost:** one more click to write a message, and FORGE’s parity count and VECTRA’s llama.cpp comparison now appear only in their articles.

## D-009: Recommend further reading by rule

Articles end with up to two links chosen by `src/lib/related.ts`: same repository first, then shared tags, then category. Work marked "Verification pending" or "Draft" is never recommended.

**Why:** 37 articles ended with no onward link. A hand-kept list would go stale with each new entry.
**Cost:** the wording and order cannot be tuned per article.

## D-008: Link previews use the shared metadata helper

Every page builds its title, description and social tags with `pageMetadata()`.

**Why:** About, Contact and the three archives lacked their own social title and URL.

## D-007: First Principles metrics say "Repository-reported"

The four cards previously said "VERIFIED".

**Why:** `docs/M4.2-METRICS-PROVENANCE.md` classes most of these figures as repository-reported, with a few derived analytically. A reader would take "verified" to mean someone re-ran them. Other homepage cards already name their evidence level.
**Revisit when:** the figures are re-run independently and the ledger says so.

## D-006: No visible text below 11px

**Why:** labels, tags and dates were set at 7px to 10px, hardest to read on phones. The uppercase monospace style is kept, only larger.
**Exception:** the photo placeholder in `.photo-compact`, which is not shown while the portrait exists.
**Enforced by:** `tests/milestone-5.spec.ts`.

## D-005: `www` is the canonical host

Superseded by D-015.

## D-004: Contact email is off unless explicitly configured

Local and preview environments use a mock that never sends. Live sending needs every provider setting. See [docs/CONTACT-INTEGRATION.md](docs/CONTACT-INTEGRATION.md).

## D-003: Content is MDX in the repository

Entries are validated at build time and code entries pin a commit. There is no CMS, and MDX is treated as trusted code, so it never comes from users.

## D-002: Unverified work stays visible but labelled

H-STAR and MobileLoRA are published as "Verification pending", excluded from search engines and the sitemap, and never featured.

## D-001: Webpack for production builds

Turbopack stalled on the original Windows machine. Worth retrying after a Next.js upgrade.
