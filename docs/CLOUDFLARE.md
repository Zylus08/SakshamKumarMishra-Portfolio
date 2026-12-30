# Deploy to Cloudflare Workers

The site runs on Cloudflare as a Worker named `sakshamkumarmishra-portfolio`, using the OpenNext adapter. This is separate from the Vercel deployment: neither updates the other.

## Before you deploy

Sign in once. A browser window opens.

```powershell
npx wrangler login
```

Choose the account. `npx wrangler whoami` lists the ones you can use.

```powershell
$env:CLOUDFLARE_ACCOUNT_ID = "your-account-id"
```

## Build, check, deploy

Build the Worker:

```powershell
npm run cf:build
```

Run it locally and check every page, asset and 404:

```powershell
npm run cf:check
```

Deploy. This publishes a public address and replaces the current version of the Worker:

```powershell
npm run cf:deploy
```

Check the deployed copy, using the address the last command printed:

```powershell
npm run cf:check -- https://sakshamkumarmishra-portfolio.your-subdomain.workers.dev
```

A brand-new address can return 404 for some pages during its first minute. Wait, then check again.

To publish a separate copy under another name, add it to the command:

```powershell
npm run cf:deploy -- --name another-name
```

## Automatic builds from GitHub

Connect the repository to the Worker in Cloudflare and keep the default commands. Production and pull request builds both build the site themselves, through `scripts/build-worker.mjs`. Setting the build command to `npm run cf:build` also works; the site is still built only once.

- **Keep the OpenNext config in `cloudflare/`.** When it is in the project root, `wrangler deploy` hands over to OpenNext before anything is built and fails with "Could not find compiled Open Next config".
- **Keep the `previews` block.** Cloudflare builds pull requests with `npx wrangler preview`, which stops if `wrangler.jsonc` has no `previews` entry, even an empty one.
- **The names must match.** `name` in `wrangler.jsonc` has to equal the connected Worker's name, or Cloudflare fails the build.

## Contact form

The form is off by default and shows the email address instead. To send live email, first read [CONTACT-INTEGRATION.md](CONTACT-INTEGRATION.md). Then set each value it lists as a secret, for example:

```powershell
npx wrangler secret put RESEND_API_KEY
```

Add the `workers.dev` address to `CONTACT_ALLOWED_ORIGINS`, or the form will reject messages sent from it.

## Limits to know about

- Content is built in. Deploy again after changing anything in `src/content` or `public`.
- Images are served at their original size, because no Cloudflare Images binding is set up.
- Canonical links always point to `sakshamkumarmishra.cv`, also on preview copies. The `www` redirect is a Redirect Rule in the Cloudflare dashboard.

## Undo a deployment

```powershell
npx wrangler rollback
```
