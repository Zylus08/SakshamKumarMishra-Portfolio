# Deploy to Cloudflare Workers

The site runs on Cloudflare as a Worker named `saksham-portfolio`, using the OpenNext adapter. This is separate from the Vercel deployment: neither updates the other.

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
npm run cf:check -- https://saksham-portfolio.your-subdomain.workers.dev
```

A brand-new address can return 404 for some pages during its first minute. Wait, then check again.

## Contact form

The form is off by default and shows the email address instead. To send live email, first read [CONTACT-INTEGRATION.md](CONTACT-INTEGRATION.md). Then set each value it lists as a secret, for example:

```powershell
npx wrangler secret put RESEND_API_KEY
```

Add the `workers.dev` address to `CONTACT_ALLOWED_ORIGINS`, or the form will reject messages sent from it.

## Limits to know about

- Content is built in. Deploy again after changing anything in `src/content` or `public`.
- Images are served at their original size, because no Cloudflare Images binding is set up.
- Canonical links still point to `www.sakshamkumarmishra.cv`.

## Undo a deployment

```powershell
npx wrangler rollback
```
