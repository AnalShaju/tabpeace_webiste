/** Single source of truth for site-wide identity. */
export const site = {
  name: "TabPeace",
  // `||`, not `??`: an empty NEXT_PUBLIC_SITE_URL (as in .env.example) must
  // still fall back to production, so no preview or localhost URL leaks into
  // canonical, Open Graph or the sitemap.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.tabpeace.xyz").replace(
    /\/$/,
    "",
  ),
  author: "Anal Shaju",
  xHandle: "@analshaju_",
  xUrl: "https://x.com/analshaju_",
  title: "TabPeace: tab groups, just by typing",
  description:
    "TabPeace is a Chrome extension that sorts your open tabs into Chrome tab groups. Just type what you need. No dragging, sorting or manual grouping. Free to try.",
  /** Chrome Web Store listing. Every "Add to Chrome" button uses this. */
  storeUrl:
    "https://chromewebstore.google.com/detail/tabpeace/gjbapigoememnjmohcbhpgicclgjhaon",
  ogAlt: "TabPeace: a smarter way to handle too many tabs",
} as const;
