import { SITE_COUNTS, siteCountsFor } from "@semio-community/ecosystem-content-schema";
import { type CountValues, registerIconCollections } from "@semio-community/ecosystem-site-core";
import type { ContentPageRecords } from "@semio-community/ecosystem-site-core/content-page-data";
import { Suspense, lazy } from "react";
import { siteConfig } from "@/site.config";
import { siteTheme } from "@/site.theme";

// The preview is drawn in the browser, so the icons a page names have to be
// there first: every set `lib/register-icons` gives the build. Each is
// imported by itself, which keeps it in a file whose name does not change
// from one build to the next, so the previews' branch stores it once.
const Playground = lazy(async () => {
	const [solar, mdi, hugeicons, { Playground }] = await Promise.all([
		import("@iconify-json/solar/icons.json"),
		import("@iconify-json/mdi/icons.json"),
		import("@iconify-json/hugeicons/icons.json"),
		import("@semio-community/ecosystem-site-core/lab/playground"),
	]);
	registerIconCollections({ solar: solar.default, mdi: mdi.default, hugeicons: hugeicons.default });
	return { default: Playground };
});

const pages = Object.values(
	import.meta.glob<{ meta: { title: string } }>("/src/page-data/*.json", { eager: true, import: "default" }),
).map((data) => ({ name: data.meta.title, data }));

const counts = siteCountsFor(SITE_COUNTS, siteConfig.siteKey);

interface Props {
	records: ContentPageRecords;
	countValues: CountValues;
}

/** The layout playground with what this site gives a page: its look, records, counts and pages. */
export default function SitePlayground({ records, countValues }: Props) {
	return (
		<Suspense fallback={<p className="esc-page-column py-6">Loading the icons…</p>}>
			<Playground
				pages={pages}
				baseUrl={import.meta.env.BASE_URL}
				theme={siteTheme}
				records={records}
				counts={counts}
				countValues={countValues}
			/>
		</Suspense>
	);
}
