// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { resolve } from "node:path";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv, type Plugin } from "vite";

/**
 * The dev server runs in Node, which has no "cloudflare:workers". This stands in for
 * it with a local copy of the database (create it with `npm run db:local`), and gives
 * server code the keys from .env.
 */
function cloudflareInDev(): Plugin {
  const id = "\0cloudflare-dev-env";
  return {
    name: "cloudflare-dev-env",
    apply: "serve",
    enforce: "pre",
    config() {
      for (const [key, value] of Object.entries(loadEnv("development", process.cwd(), ""))) {
        process.env[key] ??= value;
      }
    },
    resolveId: (source) => (source === "cloudflare:workers" ? id : undefined),
    load: (source) =>
      source === id
        ? `import { getPlatformProxy } from "wrangler";
           const proxy = (globalThis.__cloudflareProxy ??= getPlatformProxy());
           export const env = (await proxy).env;`
        : undefined,
  };
}

/**
 * The Anthropic SDK has file helpers that do not survive bundling for Cloudflare
 * ("buffer is not defined"). They are not used here, so the build takes the SDK's own
 * version without them.
 */
function anthropicWithoutNodeHelpers(): Plugin {
  return {
    name: "anthropic-without-node-helpers",
    apply: "build",
    enforce: "pre",
    resolveId: (source) =>
      source === "@anthropic-ai/sdk/internal/builtins/node"
        ? resolve("node_modules/@anthropic-ai/sdk/internal/builtins/neutral.mjs")
        : undefined,
  };
}

export default defineConfig({
  vite: {
    plugins: [cloudflareInDev(), anthropicWithoutNodeHelpers()],
    ssr: {
      noExternal: ["react-razorpay", "pdfjs-dist", "@ricky0123/vad-web", "@huggingface/transformers"],
    },
  },
});
