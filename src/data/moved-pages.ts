/**
 * Addresses this site used to serve, and where each one leads now. Search
 * results and links shared elsewhere still point at them, so
 * `src/pages/[...moved].astro` answers each one with a redirect. An old
 * address with nothing to show in its place is left out on purpose: the
 * "not found" page is more honest than an unrelated one.
 *
 * A page published at one of these addresses takes over from its redirect.
 * Remove the entry then, because the sitemap leaves out every address here.
 *
 * When this site has no page to offer, the address leads to
 * semio.community, which carries the content of every site. Those entries
 * are written out because content doesn't say which site is home to it. If
 * it comes to, they can be worked out from the content instead, leaving
 * only this site's own moves here.
 */
const communitySite = "https://semio.community";

/** Events that were listed here before each site chose its own. */
const communityEvents = [
	"aaai-2023-fss",
	"aaai-2023-sss",
	"aaai-2024-fss",
	"aaai-2025-fss",
	"actuate-2025",
	"advancing-hri-research-and-benchmarking-2023",
	"ces-2024",
	"chatbot-conference-2024",
	"dialogue-with-robots-2023",
	"emerging-test-methods-metrics-accessible-hri-2023",
	"hri-2023",
	"hri-2024",
	"hri-2024-pioneers",
	"hri-2025",
	"hri-2025-industry-day",
	"hri-2025-pioneers",
	"hri-2025-quori-community-feedback",
	"hri-2026",
	"hri-2026-pioneers",
	"hri-best-practices-2025",
	"hri-in-academia-and-industry-aaai-2023",
	"hri-in-academia-and-industry-roman-2023",
	"humanoids-summit-2024",
	"humanoids-summit-2025",
	"icra-2025",
	"icsr-ai-2024",
	"icsr-ai-2025",
	"quori-community-workshop-2025",
	"replication-studies-of-hri-research-2024",
	"ro-man-2024",
	"robot-design-competition-2024",
	"ros4sr-2024",
	"rss-2025",
	"sr-unboxed-2025",
	"tahri-2024",
	"unitree-g1-humanoid-training-2025",
	"ur-rad-2023",
	"ur-rad-2024",
	"ur-rad-2025",
];

/** Old path, without slashes at either end, to the address that replaces it. */
export const movedPages: Record<string, string> = {
	about: "/",
	"hardware/quoriv1": "/hardware/quori-v1/",
	"hardware/quoriv2": "/hardware/quori-v2/",

	contributors: `${communitySite}/contributors/`,
	"get-involved": `${communitySite}/get-involved/`,
	hardware: `${communitySite}/projects/#hardware`,
	"hardware/ommie": `${communitySite}/hardware/ommie/`,
	organization: `${communitySite}/contributors/#partners`,
	partners: `${communitySite}/contributors/#partners`,
	people: `${communitySite}/contributors/#people`,
	projects: `${communitySite}/projects/`,
	research: `${communitySite}/projects/#research`,
	services: `${communitySite}/services/`,
	software: `${communitySite}/projects/#software`,
	...Object.fromEntries(
		communityEvents.map((slug) => [`events/${slug}`, `${communitySite}/events/${slug}/`]),
	),
};
