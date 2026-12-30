// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact, tailwindcss,
// tsConfigPaths and nitro. Adding any of them again here breaks the app with duplicate plugins.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Kept in a variable because the config's types only list some of the options Nitro accepts.
const nitro = {
  preset: "vercel",
  routeRules: {
    "/**": {
      headers: {
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
        "Content-Security-Policy": "base-uri 'self'; frame-ancestors 'none'; form-action 'self'",
      },
    },
  },
};

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  nitro,
});
