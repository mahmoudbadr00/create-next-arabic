import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

import type { Locale } from "../interfaces/Options";
import { toPackageName } from "../utils/toPackageName";

export interface CopyOptions {
  template: string;
  /** Absolute path of the new app. */
  target: string;
  locale: Locale;
}

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

const replaceIn = (path: string, from: string, to: string): void => {
  const text = readFileSync(path, "utf8");
  if (!text.includes(from)) throw new Error(`The template changed: "${from}" is not in ${path}.`);
  writeFileSync(path, text.replace(from, to));
};

/** Writes the app. Throws rather than touch a folder that already holds something. */
export function copyTemplate({ template, target, locale }: CopyOptions): void {
  const taken = existsSync(target) ? readdirSync(target).filter((entry) => entry !== ".git") : [];
  if (taken.length > 0) throw new Error(`${target} is not empty. Choose another folder.`);

  mkdirSync(target, { recursive: true });
  cpSync(template, target, { recursive: true });
  // npm never publishes a file called .gitignore.
  renameSync(join(target, "gitignore"), join(target, ".gitignore"));

  replaceIn(join(target, "package.json"), '"name": "my-app"', `"name": "${toPackageName(basename(target))}"`);
  if (locale !== "ar") {
    replaceIn(
      join(target, "src/lib/i18n/config.ts"),
      'defaultLocale: Locale = "ar"',
      `defaultLocale: Locale = "${locale}"`,
    );
  }
}
