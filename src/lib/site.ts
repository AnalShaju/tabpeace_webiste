/** Single source of truth for site-wide identity. */
export const site = {
  name: "TabPeace",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  author: "Anal Shaju",
  xHandle: "@analshaju_",
  xUrl: "https://x.com/analshaju_",
  title: "TabPeace: tab groups, just by typing",
  description:
    "TabPeace is a Chrome extension that sorts your open tabs into Chrome tab groups. Just type what you need. No dragging, sorting or manual grouping. Coming soon.",
  ogAlt: "TabPeace: a smarter way to handle too many tabs",
} as const;
