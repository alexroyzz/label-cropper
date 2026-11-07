import { SEO_PAGES } from "../src/seoPages.js";

export default function sitemap() {
  return Object.values(SEO_PAGES).map((page) => ({
    url: page.canonical,
    ...(page.post
      ? { lastModified: new Date(page.post.updated || page.post.date) }
      : {}),
    ...(page.alternates
      ? {
          alternates: {
            languages: Object.fromEntries(
              page.alternates.map(({ hreflang, href }) => [hreflang, href]),
            ),
          },
        }
      : {}),
  }));
}
