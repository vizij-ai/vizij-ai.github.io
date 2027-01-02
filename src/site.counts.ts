import { SITE_COUNTS, siteCountsFor } from "@semio-community/ecosystem-content-schema";
import { assertCountValues, type CountValues } from "@semio-community/ecosystem-site-core";
import { siteConfig } from "@/site.config";
import { countProjects, countUpcomingEvents } from "@/utils/collections";

/**
 * The counts this site's pages may show, by name, from the shared
 * registry. Page data names one as `{ "count": "projects.all" }` instead of
 * typing the figure, so it never goes stale.
 */
export const siteCounts = siteCountsFor(SITE_COUNTS, siteConfig.siteKey);

/**
 * Each count's value for this build. A count that changes with the date
 * also says when it next changes, which the build publishes in
 * `content-version.json` so the site is rebuilt then.
 */
export const siteCountValues = {
	"projects.all": await countProjects(),
	"events.upcoming": await countUpcomingEvents(),
} satisfies CountValues;

assertCountValues(siteCounts, siteCountValues);
