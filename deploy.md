# Deploying to Cloudflare Workers

This site is built with Astro and deployed as a **Cloudflare Worker** (named
`blog`) that serves the built site from `dist/` on the custom domain
`hi-emmanuel.com`.

## Architecture

```
your push → GitHub Actions builds Astro → wrangler deploy → Cloudflare Worker "blog"
                                                                    ↑
                                                             hi-emmanuel.com
```

- `astro.config.mjs` uses the `@astrojs/cloudflare` adapter, so `npm run build`
  emits the static site plus a worker entry at `dist/_worker.js/`.
- `wrangler.jsonc` points the Worker at `dist/_worker.js/index.js` and binds
  `dist/` as static assets (`ASSETS`). Observability (logs, traces) is enabled.
- `public/.assetsignore` keeps `_worker.js` and `_routes.json` from being
  uploaded as public assets.

## One-time setup

### 1. GitHub secrets
In the repo: **Settings → Secrets and variables → Actions**, add:

- `CLOUDFLARE_API_TOKEN` — an API token with permission to edit Workers
  (the "Edit Cloudflare Workers" template works).
- `CLOUDFLARE_ACCOUNT_ID` — your Cloudflare account ID.

### 2. Custom domain
With `hi-emmanuel.com` as a zone in your Cloudflare account, attach it to the
Worker: **Workers & Pages → blog → Settings → Domains & Routes → Add → Custom
domain**. Cloudflare creates the DNS record and TLS certificate for you.

### 3. Astro config
The site lives at the domain root, so `base` is `/` and `site` is the full URL:

```js
// astro.config.mjs
export default defineConfig({
  site: 'https://hi-emmanuel.com',
  base: '/',
  integrations: [mdx(), sitemap()],
  adapter: cloudflare(),
});
```

## Day-to-day workflow

Just push to `main`:

```
git push origin main
```

`.github/workflows/deploy-cloudflare.yml` checks out the repo, runs `npm ci`
and `npm run build` on Node 22, then deploys with
`cloudflare/wrangler-action@v3`. You can also trigger a manual run from the
**Actions** tab (`workflow_dispatch`).

### Deploying or previewing locally

```bash
npm run preview   # build, then serve the Worker locally with `wrangler dev`
npm run deploy    # build, then `wrangler deploy` (requires `wrangler login`)
```

## GitHub Pages (retired)

The site used to be served from GitHub Pages behind Cloudflare.
`.github/workflows/deploy.yml` is kept as a manual-only fallback (it no longer
runs on push). `public/CNAME` is a leftover from that setup and isn't used by
the Worker.
