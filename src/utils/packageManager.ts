import type { PackageManager } from "../interfaces/Options";

export const packageManagers = ["npm", "pnpm", "yarn", "bun"] as const;

export const isPackageManager = (value: unknown): value is PackageManager =>
  (packageManagers as readonly unknown[]).includes(value);

/** The one this command was started with: "pnpm/9.1.0 npm/? node/v22" → "pnpm". */
export function detectPackageManager(userAgent: string | undefined): PackageManager {
  const name = userAgent?.split("/")[0];
  return isPackageManager(name) ? name : "npm";
}
