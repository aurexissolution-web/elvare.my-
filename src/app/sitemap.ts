import type { MetadataRoute } from "next";
import { SITE_URL } from "./_content/site";

// Fixed date: update when the page content changes.
const LAST_MODIFIED = "2026-12-08";
const languages = { "en-MY": `${SITE_URL}/`, "ms-MY": `${SITE_URL}/ms` };

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: LAST_MODIFIED, alternates: { languages } },
    { url: `${SITE_URL}/ms`, lastModified: LAST_MODIFIED, alternates: { languages } },
  ];
}
