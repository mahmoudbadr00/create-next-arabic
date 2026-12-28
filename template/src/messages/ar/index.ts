import type { Messages } from "@/lib/i18n/interfaces/I18n";
import common from "./common.json";
import customers from "./customers.json";

/** Typed against English: a sentence without a translation does not compile. */
const messages: Messages = {
  ...common,
  ...customers,
};

export default messages;
