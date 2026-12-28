/**
 * The test that matters: creates an app with the built command, installs it,
 * and runs the app's own checks, before and after generating a feature.
 */
import { execSync } from "node:child_process";
import { rmSync } from "node:fs";
import { join } from "node:path";

const app = join(process.cwd(), ".tmp", "app");
const run = (command, cwd = process.cwd()) => {
  console.log(`\n> ${command}`);
  execSync(command, { cwd, stdio: "inherit" });
};

rmSync(app, { recursive: true, force: true });
run(`node dist/index.js "${app}" --no-git`);
run("npm run verify", app);
run('npm run feature -- order-items "بنود الطلبات"', app);
run("npm run verify", app);
