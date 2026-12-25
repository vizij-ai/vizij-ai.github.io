import {
	isBaseRelativePath,
	isExternalUrl,
	resolveBaseUrl,
	resolveSitePath as resolveSitePathUnder,
	url as urlUnder,
} from "@semio-community/ecosystem-site-core";

export { isBaseRelativePath, isExternalUrl, resolveBaseUrl };

/*
 * The base path is read here, in the site's own code, and passed on. The
 * build substitutes `import.meta.env.BASE_URL` in the site's modules but not
 * inside the shared package, where it reads as unset during server
 * rendering. Left to the package, every path would resolve from the domain
 * root, which breaks links and assets on pull request previews served under
 * `/pr-preview/pr-N/`.
 */
const BASE_URL = import.meta.env.BASE_URL;

/** Resolves a path under the site's base path. */
export function url(path = "", base: string = BASE_URL): string {
	return urlUnder(path, base);
}

/** Adds the site's base path to a root-relative site path; other values pass through. */
export function resolveSitePath(value: string, base: string = BASE_URL): string {
	return resolveSitePathUnder(value, base);
}

export function homeUrl(): string {
	return url("/");
}
