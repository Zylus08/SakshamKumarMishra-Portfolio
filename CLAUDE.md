# CLAUDE.md

Portfolio of Saksham Kumar Mishra: Next.js 16 App Router, React 19, TypeScript, MDX content, one global stylesheet. Read [PLANS.md](PLANS.md) for what is next and [DECISIONS.md](DECISIONS.md) before changing something that looks odd.

## Rules

- Use `npm run build` for the production build, since the script already passes `--webpack`.
- Keep contact in mock transport for local review; do not add live provider credentials.
- Put professional URLs in `profile.socials` in `src/lib/profile.ts`, and PDF or photo metadata in `src/lib/assets.ts`.
- Add new content as a kebab-case `.mdx` file in the matching `src/content` folder; the filename becomes the slug.
- Never accept untrusted uploads or user-authored MDX through an endpoint.
- Never invent or strengthen a claim. Metrics need a source in the entry's pinned `evidence` commit, and results nobody here re-ran are "Repository-reported", not "Verified".
- Do not rerun `scripts/seed-content.mjs`; it regenerates placeholders over edited case studies.
- Do not deploy, push or change DNS without the owner's approval.

## Where things live

| Need | Place |
| --- | --- |
| Routes | `src/app`; `[collection]` serves research, projects and writing |
| Content loading and frontmatter schema | `src/lib/content.ts` |
| Homepage selection and proof points | `src/lib/career-pathways.ts`, `src/lib/homepage-evidence.ts` |
| First Principles cards | `src/components/first-principles-collection.tsx` |
| Page metadata | `pageMetadata()` in `src/lib/site-metadata.ts` |
| Project logos | `src/components/project-mark.tsx` |
| Article recommendations | `src/lib/related.ts` |
| Command palette search | `src/lib/command-search.ts` |
| Colours, type and layout | `src/app/globals.css` (tokens at the top) |

## Interface conventions

- Use the CSS variables for colour. Both themes must pass axe WCAG 2.2 AA.
- No visible text below 11px. No horizontal overflow at 320px.
- Reuse `.section`, `.eyebrow`, `.micro`, `.text-link`, `.button`, `.proof-point` and `.personal-redirect` before adding a class.
- Animation must stop under `prefers-reduced-motion`, and content must be readable without JavaScript.
- The homepage has exactly six `main section` elements, seven featured projects (three panels, then four rows) and three featured research notes. Tests and `validate:content` enforce this.

## Cloudflare

- The Worker cannot read `src/content` or `public` at request time. Keep every page prerendered and `dynamicParams = false`.
- Keep `cloudflare/open-next.config.ts` out of the project root, or Cloudflare's production builds fail. See `docs/CLOUDFLARE.md`.
- `npm run cf:deploy` publishes to a real account. Never run it without the owner's approval of the account.
- Keep `next` within the versions `@opennextjs/cloudflare` accepts.

## Checks

Commands are in [INSTRUCTIONS.md](INSTRUCTIONS.md). Before calling work done, run content, MDX, unit, typecheck, lint, build and Playwright.

- Playwright serves the existing `.next` build, so build first and do not rebuild while it runs.
- Playwright rewrites tracked screenshots in `docs/assets/`. Restore them unless updating them is the task.
- Record changes in `CHANGES.md`, lasting choices in `DECISIONS.md`, and tick off `PLANS.md`.
