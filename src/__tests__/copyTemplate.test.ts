import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { copyTemplate } from "../steps/copyTemplate";

const template = join(process.cwd(), "template");
let folder: string;

beforeEach(() => {
  folder = mkdtempSync(join(tmpdir(), "create-next-arabic-"));
});
afterEach(() => rmSync(folder, { recursive: true, force: true }));

const read = (target: string, path: string) => readFileSync(join(target, path), "utf8");

describe("copyTemplate", () => {
  it("writes an app named after its folder, in Arabic", () => {
    const target = join(folder, "nested", "My Shop");
    copyTemplate({ template, target, locale: "ar" });

    expect(JSON.parse(read(target, "package.json")).name).toBe("my-shop");
    expect(read(target, "src/lib/i18n/config.ts")).toContain('defaultLocale: Locale = "ar"');
    expect(read(target, ".gitignore")).toContain("node_modules");
    expect(existsSync(join(target, "gitignore"))).toBe(false);
    expect(existsSync(join(target, "src/app/[locale]/layout.tsx"))).toBe(true);
  });

  it("can make English the default", () => {
    const target = join(folder, "shop");
    copyTemplate({ template, target, locale: "en" });
    expect(read(target, "src/lib/i18n/config.ts")).toContain('defaultLocale: Locale = "en"');
  });

  it("accepts a folder that holds only a repository", () => {
    mkdirSync(join(folder, ".git"));
    expect(() => copyTemplate({ template, target: folder, locale: "ar" })).not.toThrow();
  });

  it("never writes into a folder with files", () => {
    writeFileSync(join(folder, "notes.txt"), "mine");
    expect(() => copyTemplate({ template, target: folder, locale: "ar" })).toThrow("not empty");
    expect(readdirSync(folder)).toEqual(["notes.txt"]);
  });
});
