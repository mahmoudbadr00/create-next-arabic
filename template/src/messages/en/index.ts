import common from "./common.json";
import customers from "./customers.json";

/** The source catalogue. Its keys are the only ids `t()` accepts. */
const messages = {
  ...common,
  ...customers,
};

export default messages;
