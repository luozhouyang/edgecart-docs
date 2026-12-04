# EdgeCart Docs

Public documentation site for EdgeCart, built with
[Cloudflare Nimbus](https://nimbus-docs.com) (Astro) and deployed to Cloudflare
Workers Static Assets at <https://edgecart.dev>.

## Requirements

- Node.js 22.23.4+
- pnpm

## Commands

```sh
pnpm install
pnpm dev          # local dev server
pnpm build        # production build to dist/
pnpm preview      # preview the Astro build
pnpm preview:cf   # preview the production build with wrangler
pnpm typecheck    # astro check
pnpm lint:docs    # Nimbus authoring lint
pnpm check        # Nimbus preflight (env, structure, authoring, types)
pnpm deploy       # astro check + build, then wrangler deploy
```

## Content

- Pages live in `src/content/docs/`:
  - `merchants/` — store-owner tasks.
  - `modules/` — business-domain overviews of the commerce modules.
  - `developers/` — self-hosting, APIs, and webhooks.
  - `plugins/` — sandboxed plugin development, admin UI, and storefront slots.
  - `reference/` — API conventions, limitations, and glossary.
- Shared snippets live in `src/content/partials/`.
- The API reference is generated from `src/api/openapi.yaml` and served at
  `/api`.
- Writing and review rules are in [CONTRIBUTING.md](./CONTRIBUTING.md).

## Checks

Run the production build before `check`/`lint:docs` on a fresh checkout: the
Nimbus link rules read the route list written by `astro build`.

```sh
pnpm typecheck
pnpm build
pnpm check
pnpm lint:docs
```

## Planning documents

`docs/` holds local planning material and is intentionally ignored by git.
It is not part of the published site.

## Deployment

The production origin is `https://edgecart.dev`, attached to the
`edgecart-docs` Worker. Deploy the current build with:

```sh
pnpm deploy
```
