import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

const nimbusConfig = defineNimbusConfig({
  // TODO(launch): set the production origin (no trailing slash) before
  // publishing. It drives canonical URLs, absolute OG image URLs, robots.txt,
  // sitemap, and the links in /llms.txt — leaving the placeholder breaks them.
  site: "https://example.com",
  title: "EdgeCart",
  description: "EdgeCart documentation for independent-store merchants and developers.",
  locale: "en",
  github: "https://github.com/luozhouyang/edgecart-docs",
  socialImageAlt: "EdgeCart documentation",
  // Public Storefront API reference, generated from the curated spec.
  api: [
    {
      collection: "api",
      spec: "./src/api/openapi.yaml",
      routes: {
        convention: "resource-action-v2",
        operations: {
          retrieveStorefrontConfig: "storefront-config",
          listStorefrontProducts: "store/products",
          retrieveStorefrontProduct: "store/products/retrieve",
          listStorefrontCategories: "store/categories",
          listStorefrontCollections: "store/collections",
          listStorefrontRegions: "store/regions",
          createStorefrontCart: "store/carts",
          retrieveStorefrontCart: "store/carts/retrieve",
          updateStorefrontCart: "store/carts/update",
          addStorefrontCartLineItem: "store/carts/line-items/add",
          updateStorefrontCartLineItem: "store/carts/line-items/update",
          removeStorefrontCartLineItem: "store/carts/line-items/remove",
          addStorefrontShippingMethod: "store/carts/shipping-methods/add",
          removeStorefrontShippingMethod: "store/carts/shipping-methods/remove",
          applyStorefrontPromotion: "store/carts/promotions/apply",
          removeStorefrontPromotion: "store/carts/promotions/remove",
          listStorefrontShippingOptions: "store/shipping-options",
          createStorefrontPaymentCollection: "store/payment-collections",
          createStorefrontPaymentSession: "store/payment-sessions/create",
          authorizeStorefrontPaymentSession: "store/payment-sessions/authorize",
          listStorefrontPaymentProviders: "store/payment-providers",
          completeStorefrontCart: "store/carts/complete",
          retrieveStorefrontOrder: "store/orders/retrieve",
        },
      },
    },
  ],
  // The home page leads the sidebar; every other page joins it automatically.
  sidebar: {
    items: [
      "index",
      { label: "Merchant guide", autogenerate: { directory: "merchants" } },
      { label: "Commerce modules", autogenerate: { directory: "modules" } },
      { label: "Developer guide", autogenerate: { directory: "developers" } },
      { label: "Plugin guide", autogenerate: { directory: "plugins" } },
      { label: "API reference", link: "/api" },
      { label: "Reference", autogenerate: { directory: "reference" } },
      { label: "Changelog", link: "/changelog" },
    ],
  },
});

export default defineConfig({
  // nimbus:adapter
  output: "static",
  // Tailwind v4 via its Vite plugin (the integration Astro recommends for
  // Tailwind v4 — replaces the PostCSS plugin, which doesn't build under
  // Astro 7's Vite 8 bundler).
  vite: {
    plugins: [tailwindcss()],
  },
  // Hover-prefetch link targets so full-page navigations feel instant without
  // a client-side router.
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    nimbus(nimbusConfig, {
      // Authoring rules are opt-in by design — your repo, your taste. The
      // two below are the load-bearing pair: frontmatter has to validate
      // against the content schema for the page to render properly, and
      // broken internal links are 404s for your readers. Add the others
      // (heading hierarchy, code-block language, style, etc.) when you're
      // ready to enforce them — see `nimbus-docs lint --help`.
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        // Wrap wide tables so they scroll instead of overflowing the page
        // (styled by `.nb-table-scroll` in src/styles/prose.css).
        hastPlugins: [tableScroll()],
        // `## Install {#install}` gives a heading a fixed id. A heading that
        // ends in other `{…}` text, such as `{account_id}` in a .md file, is
        // read as attributes too; remove this to keep it as text.
        features: { headingAttributes: true },
      },
    }),
  ],
});
