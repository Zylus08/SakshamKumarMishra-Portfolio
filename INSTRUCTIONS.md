# Instructions

How to run, edit, check and release this site.

## Set up

Use Node.js 24. No secrets are needed for local work.

```powershell
npm ci
```

```powershell
npm run dev
```

Open http://localhost:3000.

## Common edits

| To change | Edit |
| --- | --- |
| Name, email, social links, interests | `src/lib/profile.ts` |
| Résumés and photographs | Add the file under `public/`, then update `src/lib/assets.ts` |
| Journey timeline (every year but the latest starts folded) | `src/lib/journey.ts` |
| Experience strip under the hero | `src/lib/experience.ts` |
| Homepage projects, their order and how many are large | `src/lib/career-pathways.ts` |
| Colours | The variables at the top of `src/app/globals.css`, in both themes |

### Add an article or project

1. Create `src/content/projects/my-project.mdx` (or `research`, `writing`). The filename becomes the URL.
2. Fill in the frontmatter described in [docs/CONTENT-AUTHORING.md](docs/CONTENT-AUTHORING.md).
3. Include `## Results` in projects and research. Validation requires it.
4. Choose specific tags. They drive search and the "Keep reading" links.
5. Run the checks. Some tests assert exact catalogue counts, so update those counts too.

## Check your work

```powershell
npm run validate:content
```

```powershell
npm run test:mdx
```

```powershell
npm run test:unit
```

```powershell
npm run typecheck
```

```powershell
npm run lint
```

```powershell
npm run build
```

Browser tests run against that build. To use the Edge browser already on Windows instead of downloading Chromium:

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"; npm test
```

To finish sooner, run two halves in separate terminals:

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"; $env:SKM_TEST_PORT = "3101"; npx playwright test --shard=1/2 --reporter=list --output=test-results/a
```

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"; $env:SKM_TEST_PORT = "3102"; npx playwright test --shard=2/2 --reporter=list --output=test-results/b
```

The browser tests rewrite tracked screenshots in `docs/assets/`. If you did not mean to update them, and have no other edits there, restore them:

```powershell
git restore docs/assets
```

## Release

Follow [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for Vercel or [docs/CLOUDFLARE.md](docs/CLOUDFLARE.md) for Cloudflare. Add an entry to [CHANGES.md](CHANGES.md) first. Live contact email has its own guide: [docs/M4-EMAIL-DEPLOYMENT-GUIDE.md](docs/M4-EMAIL-DEPLOYMENT-GUIDE.md).
