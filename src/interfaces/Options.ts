import type { locales } from "../utils/parseArguments";
import type { packageManagers } from "../utils/packageManager";

export type Locale = (typeof locales)[number];
export type PackageManager = (typeof packageManagers)[number];

export interface Options {
  /** Where the app goes, as the user typed it. */
  folder: string | undefined;
  locale: Locale | undefined;
  packageManager: PackageManager | undefined;
  install: boolean;
  git: boolean;
  help: boolean;
  version: boolean;
}
