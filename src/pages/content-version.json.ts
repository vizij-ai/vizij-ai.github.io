import { siteConfig } from "@/site.config";
import { siteCountValues } from "@/site.counts";
import { getNextDateChange } from "@/utils/collections";
import { type BuildDateInfo, getActiveSiteContext } from "@semio-community/ecosystem-site-core";
import type { APIRoute } from "astro";

/**
 * What the publishing pipeline reads about this build. Pages change with
 * the date as well as with edits: an event ends, a featured window opens
 * or closes, a count drops. `nextChangeAt` is the soonest of those after
 * the build, so the pipeline rebuilds the site once it has passed; it is
 * `null` when nothing the site shows will change with the date alone.
 */
export const GET: APIRoute = async () => {
	const site = getActiveSiteContext();
	if (!site) throw new Error("content-version.json: no site context is installed");
	const next = await getNextDateChange(siteCountValues);
	const info: BuildDateInfo = {
		builtAt: site.now.toISOString(),
		timeZone: siteConfig.timeZone,
		nextChangeAt: next ? next.toISOString() : null,
	};
	return new Response(`${JSON.stringify(info, null, 2)}\n`, {
		headers: { "Content-Type": "application/json" },
	});
};
