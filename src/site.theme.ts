import { parseSiteThemeSettings } from "@semio-community/ecosystem-site-core/theme";

/**
 * What this site sets over the shared theme. The site shell applies it to
 * every page and content pages read it for their section looks, so a
 * change here reaches the whole site. The schema check makes a mistyped
 * setting fail the build instead of falling back without notice.
 */
export const siteTheme = parseSiteThemeSettings({
  fonts: { sans: ["Gilroy", "SFProRounded"] },
});
