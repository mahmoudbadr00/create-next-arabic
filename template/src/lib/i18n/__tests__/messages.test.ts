import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { translate } from "@/lib/i18n/translate";
import ar from "@/messages/ar";
import en from "@/messages/en";

const slots = (text: string) => (text.match(/\{\{\w+\}\}/g) ?? []).sort();

describe("messages", () => {
  it("has the same sentences in both languages", () => {
    expect(Object.keys(ar).sort()).toEqual(Object.keys(en).sort());
  });

  it("keeps every slot in the translation", () => {
    for (const [key, text] of Object.entries(ar)) expect([key, slots(text)]).toEqual([key, slots(key)]);
  });

  it("defines each sentence in one file only, so none silently replaces another", () => {
    const folder = join(process.cwd(), "src/messages/en");
    const keys = readdirSync(folder)
      .filter((file) => file.endsWith(".json"))
      .flatMap((file) => Object.keys(JSON.parse(readFileSync(join(folder, file), "utf8"))));
    expect(keys.filter((key, index) => keys.indexOf(key) !== index)).toEqual([]);
  });
});

describe("translate", () => {
  it("fills the slots and leaves unknown ones visible", () => {
    expect(translate(en, "Page {{page}} of {{lastPage}}", { page: 2 })).toBe("Page 2 of {{lastPage}}");
  });
});
