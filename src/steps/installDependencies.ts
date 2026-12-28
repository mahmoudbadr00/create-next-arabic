import { spawnSync } from "node:child_process";

import type { PackageManager } from "../interfaces/Options";

/** Returns whether the install succeeded. */
export function installDependencies(target: string, packageManager: PackageManager): boolean {
  // A shell, because on Windows these are .cmd files. The command is one of four
  // fixed words, so nothing the user typed reaches it.
  const { status } = spawnSync(`${packageManager} install`, { cwd: target, stdio: "inherit", shell: true });
  return status === 0;
}
