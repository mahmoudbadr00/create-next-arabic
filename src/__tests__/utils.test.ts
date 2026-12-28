import { detectPackageManager } from "../utils/packageManager";
import { parseArguments } from "../utils/parseArguments";
import { toPackageName } from "../utils/toPackageName";

describe("parseArguments", () => {
  it("reads the folder and the options", () => {
    expect(parseArguments(["shop", "--locale", "en", "--use", "pnpm", "--no-install", "--no-git"])).toEqual({
      folder: "shop",
      locale: "en",
      packageManager: "pnpm",
      install: false,
      git: false,
      help: false,
      version: false,
    });
  });

  it("installs and creates a repository by default", () => {
    expect(parseArguments([])).toMatchObject({ folder: undefined, install: true, git: true });
  });

  it.each([[["a", "b"]], [["a", "--locale", "fr"]], [["a", "--use", "rm -rf"]], [["a", "--unknown"]]])(
    "refuses %j",
    (argv) => {
      expect(() => parseArguments(argv)).toThrow();
    },
  );
});

describe("detectPackageManager", () => {
  it.each([
    ["pnpm/9.1.0 npm/? node/v22.0.0 linux x64", "pnpm"],
    ["npm/10.8.2 node/v20.20.2 win32 x64", "npm"],
    ["something/1.0", "npm"],
    [undefined, "npm"],
  ])("reads %p as %s", (agent, expected) => {
    expect(detectPackageManager(agent)).toBe(expected);
  });
});

describe("toPackageName", () => {
  it.each([
    ["my-shop", "my-shop"],
    ["My Shop", "my-shop"],
    [".hidden", "hidden"],
    ["shop!", "shop"],
    ["متجري", "my-app"],
  ])("turns %s into %s", (folder, expected) => {
    expect(toPackageName(folder)).toBe(expected);
  });
});
