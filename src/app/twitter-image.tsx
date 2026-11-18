import { site } from "@/lib/site";

// Segment config can't be re-exported, so it is declared here; the image
// itself is shared with the Open Graph route.
export const alt = site.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export { default } from "./opengraph-image";
