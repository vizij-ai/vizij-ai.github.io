// site.config installs the site context read below. Importing it here
// guarantees it has run first, whatever order a page imports modules in.
import { siteConfig } from "@/site.config";
import { type CollectionEntry, getCollection } from "astro:content";
import {
	createCollectionQueries,
	getActiveSiteContext,
	type QueryCollection,
} from "@semio-community/ecosystem-site-core";
import { toContentPageRecords } from "@semio-community/ecosystem-site-core/content-page-data";
import { loadEntry } from "@/utils/content-loader";
import { isDraftVisible } from "@/utils/drafts";

/**
 * This site's collection queries: the shared selectors from site-core,
 * bound to this build's site context and to the two loaders that decide
 * what this site may render.
 *
 * The selectors themselves (rankings, related-entry scoring, author
 * lines) live in site-core so every site answers these questions the
 * same way. Only the `astro:content` binding lives here, because
 * site-core cannot import it.
 *
 * The context is the one `site.config` installs, read once and passed
 * explicitly, so these rankings and every featured check elsewhere in the
 * build agree on the site and the instant.
 */

type Entries = { [C in QueryCollection]: CollectionEntry<C> };

const site = getActiveSiteContext();
if (!site) {
	throw new Error(
		"src/utils/collections.ts: no site context is installed; site.config must run first",
	);
}
const { now, timeZone } = site;

const loadCollection = <C extends QueryCollection>(collection: C) =>
	(getCollection as (c: C, filter: (entry: Entries[C]) => boolean) => Promise<Entries[C][]>)(
		collection,
		({ data }) => isDraftVisible(data.draft, data.sites),
	);

export const {
	countProjects,
	countUpcomingEvents,
	getNextDateChange,
	getAllEvents,
	getCurrentEvents,
	getFeaturedEvents,
	getUpcomingEvents,
	getAllHardware,
	getRelatedHardware,
	getAllPeople,
	getFormattedAuthors,
	getPeopleByExpertise,
	getPeopleByOrganization,
	getPartnerOrganizations,
	getAllResearch,
	getRelatedResearch,
	getResearchByOrganization,
	getAllSoftware,
	getRelatedSoftware,
} = createCollectionQueries<Entries>({
	site,
	loadCollection,
	loadEntry,
	// Rank by the same propagated featured state the payload builders
	// star: an entry featured through an active press item or award
	// ranks with the featured entries and counts as a featured event.
	featuredRanking: "propagated",
	homeOrganizationId: siteConfig.homeOrganizationId,
});

/**
 * The records a content page may show: its people, organizations and
 * events layouts list them by id or by query, and a schedule names its
 * event.
 */
export async function getPageRecords() {
	const [people, organizations, events] = await Promise.all([
		loadCollection("people"),
		loadCollection("organizations"),
		loadCollection("events"),
	]);
	return toContentPageRecords(
		{ people, organizations, events },
		{
			siteKey: siteConfig.siteKey,
			now,
			timeZone,
			homeOrganizationId: siteConfig.homeOrganizationId,
		},
	);
}
