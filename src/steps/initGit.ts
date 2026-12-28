import { spawnSync } from "node:child_process";

/** Creates a repository, unless the app already sits inside one. */
export function initGit(target: string): void {
  const git = (...args: string[]) => spawnSync("git", args, { cwd: target, stdio: "ignore" }).status === 0;
  if (!git("rev-parse", "--is-inside-work-tree")) git("init");
}
