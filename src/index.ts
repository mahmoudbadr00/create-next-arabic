import { relative, resolve } from "node:path";
import { stdin, stdout } from "node:process";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";

import { version } from "../package.json";
import { copyTemplate } from "./steps/copyTemplate";
import { initGit } from "./steps/initGit";
import { installDependencies } from "./steps/installDependencies";
import { detectPackageManager } from "./utils/packageManager";
import { parseArguments, usage } from "./utils/parseArguments";

const template = fileURLToPath(new URL("../template", import.meta.url));

/**
 * --------------------------------------------------
 *  Functions
 * --------------------------------------------------
 */

const askFolder = async (): Promise<string> => {
  if (!stdin.isTTY) throw new Error(`Name the folder.\n\n${usage}`);
  const prompt = createInterface({ input: stdin, output: stdout });
  const answer = await prompt.question("Folder for the new app (my-app): ");
  prompt.close();
  return answer.trim() || "my-app";
};

async function main(): Promise<void> {
  const options = parseArguments(process.argv.slice(2));
  if (options.help) return console.log(usage);
  if (options.version) return console.log(version);

  const target = resolve(options.folder ?? (await askFolder()));
  const packageManager = options.packageManager ?? detectPackageManager(process.env.npm_config_user_agent);

  copyTemplate({ template, target, locale: options.locale ?? "ar" });
  console.log(`Created ${target}`);
  if (options.git) initGit(target);

  let installed = false;
  if (options.install) {
    console.log(`Installing dependencies with ${packageManager}…`);
    installed = installDependencies(target, packageManager);
    // The app itself is fine, so this is a warning; scripts still see a failure.
    if (!installed) {
      console.error("The install failed. The app is in place: run it again inside the folder.");
      process.exitCode = 1;
    }
  }

  const folder = relative(process.cwd(), target);
  const steps = [
    folder && `cd ${folder.includes(" ") ? `"${folder}"` : folder}`,
    !installed && `${packageManager} install`,
    `${packageManager} run dev`,
  ].filter(Boolean);
  console.log(`\nNext:\n${steps.map((step) => `  ${step}`).join("\n")}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
