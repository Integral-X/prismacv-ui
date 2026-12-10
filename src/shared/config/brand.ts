export const BRAND_NAME = "ExpatDE Career";
export const BRAND_SHORT_NAME = "ExpatDE";
export const BRAND_APP_URL = "https://app.expatde.com";
export const EXPATDE_SITE_URL = "https://www.expatde.com";
export const BRAND_SUPPORT_EMAIL = "hello@expatde.com";

export const EXPATDE_RELOCATION_TOOLS = [
  {
    title: "EU Blue Card Calculator",
    description:
      "Check 2026–2027 salary thresholds, shortage occupations, and IT pathways.",
    href: `${EXPATDE_SITE_URL}/tools/eu-blue-card-calculator`,
  },
  {
    title: "Chancenkarte Points Calculator",
    description:
      "Score your Opportunity Card points (§ 20a/§ 20b) and blocked account funds.",
    href: `${EXPATDE_SITE_URL}/tools/chancenkarte-points-calculator`,
  },
  {
    title: "Blocked Account Comparison",
    description:
      "Compare Expatrio, Fintiba, and Coracle fees, setup speed, and health bundles.",
    href: `${EXPATDE_SITE_URL}/compare/best-blocked-account-germany`,
  },
  {
    title: "Visa Route Finder",
    description:
      "Find the fastest legal pathway to work and settle in Germany.",
    href: `${EXPATDE_SITE_URL}/route`,
  },
] as const;
