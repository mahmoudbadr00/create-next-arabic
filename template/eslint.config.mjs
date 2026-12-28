import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import { defineConfig, globalIgnores } from "eslint/config";

/**
 * The architecture, enforced: routes → features → shared, one way only.
 */
const localeAware = [
  { name: "next/link", message: "Use @/components/i18n/Link: it keeps the locale in the URL." },
  {
    name: "next/navigation",
    importNames: ["useRouter"],
    message: "Use @/hooks/useLocaleRouter: it keeps the locale in the URL.",
  },
];

const noFeatures = {
  group: ["@/features/*"],
  message: "Shared code must not depend on a feature. Move what you need to the shared layer.",
};

const noTransport = {
  group: ["@/lib/api/client"],
  importNames: ["apiRequest"],
  message: "Only a feature's models/ talks to the backend.",
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "out/**", "coverage/**", "next-env.d.ts"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: { "no-restricted-imports": ["error", { paths: localeAware, patterns: [noTransport] }] },
  },
  {
    files: ["src/{components,context,hooks,lib,types,utils}/**/*.{ts,tsx}"],
    rules: { "no-restricted-imports": ["error", { paths: localeAware, patterns: [noFeatures, noTransport] }] },
  },
  {
    files: ["src/features/*/models/**/*.ts"],
    rules: { "no-restricted-imports": ["error", { paths: localeAware }] },
  },
  {
    // The two wrappers, and the one link that changes the locale on purpose.
    files: ["src/components/{i18n/Link,chrome/LocaleSwitcher}.tsx", "src/hooks/useLocaleRouter.ts"],
    rules: { "no-restricted-imports": ["error", { patterns: [noFeatures, noTransport] }] },
  },
]);
