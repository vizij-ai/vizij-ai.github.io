import type { RecordPages } from "@semio-community/ecosystem-content-schema";
import pages from "../content/record-pages.json" with { type: "json" };

/**
 * The pages of records this site shares with the others, as the content
 * sync worked them out: where each page that only another site has is, and
 * the original of each page here that belongs to another site. A path has
 * a slash at both ends and no preview base.
 */
export const recordPages: RecordPages = pages;
