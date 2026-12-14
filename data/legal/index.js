import { isNoticeReady, notice } from "./notice.js";
import { privacy } from "./privacy.js";
import { terms } from "./terms.js";

export const legalPages = [privacy, terms, ...(isNoticeReady ? [notice] : [])];
