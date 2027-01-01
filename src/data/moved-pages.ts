import { recordPages } from "./record-pages";

/**
 * Addresses that lead to a page somewhere else, and where each one leads.
 * `src/pages/[...moved].astro` answers each one with a redirect, because
 * search results and links shared elsewhere still point at them. An old
 * address with nothing to show in its place is left out on purpose: the
 * "not found" page is more honest than an unrelated one.
 *
 * The first part comes from the content: a record that only other sites
 * show keeps its usual address here, and leads to the site it belongs to.
 * So a record can move between sites without a change in this file. The
 * rest are this site's own moves.
 *
 * A page published at one of these addresses takes over from its redirect.
 * Remove the entry then, because the sitemap leaves out every address here.
 */

/** Stands in for the sections this site has no page for, because it carries the content of every site. */
const communitySite = "https://semio.community";

/** Old path, without slashes at either end, to the address that replaces it. */
export const movedPages: Record<string, string> = {
	...Object.fromEntries(
		Object.entries(recordPages.elsewhere).map(([path, address]) => [path.slice(1, -1), address]),
	),

	about: "/",
	"hardware/quoriv1": "/hardware/quori-v1/",
	"hardware/quoriv2": "/hardware/quori-v2/",

	contributors: `${communitySite}/contributors/`,
	"get-involved": `${communitySite}/get-involved/`,
	hardware: `${communitySite}/projects/#hardware`,
	organization: `${communitySite}/contributors/#partners`,
	partners: `${communitySite}/contributors/#partners`,
	people: `${communitySite}/contributors/#people`,
	projects: `${communitySite}/projects/`,
	research: `${communitySite}/projects/#research`,
	services: `${communitySite}/services/`,
	software: `${communitySite}/projects/#software`,
};
