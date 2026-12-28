import { parseArgs } from "node:util";

import type { Locale, Options } from "../interfaces/Options";
import { isPackageManager, packageManagers } from "./packageManager";

export const locales = ["ar", "en"] as const;

export const usage = `Usage: npx create-next-arabic <folder> [options]

Options:
  --locale <ar|en>                Default language (ar)
  --use <npm|pnpm|yarn|bun>       Package manager (the one you ran this with)
  --no-install                    Do not install dependencies
  --no-git                        Do not create a git repository
  -h, --help                      Show this help
  -v, --version                   Show the version`;

const isLocale = (value: unknown): value is Locale => (locales as readonly unknown[]).includes(value);

/** Throws an `Error` with a message for the user. */
export function parseArguments(argv: string[]): Options {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      locale: { type: "string" },
      use: { type: "string" },
      "no-install": { type: "boolean", default: false },
      "no-git": { type: "boolean", default: false },
      help: { type: "boolean", short: "h", default: false },
      version: { type: "boolean", short: "v", default: false },
    },
  });

  if (positionals.length > 1) throw new Error("Give one folder. Quote it if its name has spaces.");
  if (values.locale !== undefined && !isLocale(values.locale)) {
    throw new Error(`Unknown locale "${values.locale}". Use ${locales.join(" or ")}.`);
  }
  if (values.use !== undefined && !isPackageManager(values.use)) {
    throw new Error(`Unknown package manager "${values.use}". Use ${packageManagers.join(", ")}.`);
  }

  return {
    folder: positionals[0],
    locale: values.locale,
    packageManager: values.use,
    install: !values["no-install"],
    git: !values["no-git"],
    help: values.help,
    version: values.version,
  };
}
