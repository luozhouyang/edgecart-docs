# Contributing to EdgeCart Docs

This site is built with [Cloudflare Nimbus](https://nimbus-docs.com) (Astro).
Content lives in `src/content/docs/` as MDX. The local planning directory
`docs/` is gitignored and is not part of the published site.

## Before you write

- Read the implementation plan in `docs/documentation-site-implementation-plan.md`
  (local only) for the page inventory and phasing.
- Choose the right directory:
  - `/merchants/` — tasks performed in the storefront or admin. No deployment
    terminology, no secrets, no code walkthroughs.
  - `/modules/` — business-domain overviews. Features, key concepts, how the
    module fits, related tasks and APIs. No schemas, DTOs, package internals, or
    workflow code.
  - `/developers/` — self-hosting, local development, APIs, and webhooks.
  - `/plugins/` — plugin runtime, manifest, hooks, admin UI, storefront slots,
    and publishing.
  - `/reference/` — cross-cutting lookup pages. Limitations is the canonical
    list of unsupported behavior.
  - `/api/` — generated from `src/api/openapi.yaml`; do not hand-write operation
    pages.

## Page format

Every page needs `title` and `description` frontmatter:

```mdx
---
title: Create a product
description: Add a product, its variants, prices, and images in the EdgeCart admin.
sidebar:
  order: 2
---
```

- Do not repeat the title as an H1; the layout renders it from `title`.
- Use Nimbus components: `<Aside>`, `<Steps>`, `<CardGrid>`, `<Tabs>`,
  `<PackageManagers>`, `<Render file="...">`.
- Link with root-relative paths (`/modules/catalog`). The build checks internal
  links.
- Keep code blocks copy-pasteable and label the language.

## Content rules

- Start with the outcome, then prerequisites, steps, and verification.
- Use the UI labels a reader sees, in bold.
- Money is integer minor units in developer content; show a formatted example in
  merchant content.
- Do not document a feature as available unless it exists in the current code.
  Put boundaries in `/reference/limitations` and link there.
- Do not expose secrets, real customer data, internal plans, or unsupported
  marketplace/social-login features.
- Keep module pages business-focused. Move implementation detail to the
  developer guide or API reference.

## Review checklist

- [ ] Title matches what a reader would search for; description stands alone.
- [ ] Prerequisites, steps, and a verification step are present.
- [ ] Commands were run from a clean checkout.
- [ ] Screenshots use the demo data, not real accounts.
- [ ] Merchant pages contain no deployment terms or secrets.
- [ ] Unsupported behavior is linked to `/reference/limitations`.
- [ ] Internal links resolve; no empty pages or TODOs.
- [ ] Frontmatter validates and the page appears in the intended sidebar group.

## Local checks

Run these before opening a pull request:

```sh
pnpm typecheck
pnpm build
pnpm check
pnpm lint:docs
```

`check` and `lint:docs` use the route truth written by the build, so run
`pnpm build` first on a fresh checkout.

## Adding an API operation

1. Add the path, schemas, and operation to `src/api/openapi.yaml`.
2. Use a stable `operationId`. If the derived URL is ambiguous, add an
   `operations` override in `astro.config.ts`.
3. Run `pnpm build` and confirm the operation page, `/api/llms.txt`, and the
   Markdown version under `dist/api/`.
