import { notFound } from "next/navigation";
import App from "../../src/App.jsx";
import BlogPage from "../../src/Blog.jsx";
import { SEO_PAGES } from "../../src/seoPages.js";
import { ORIGIN } from "../../src/site.js";
import { createSeoSchema } from "../../src/seoSchema.js";

export const dynamicParams = false;

function pathnameFromSlug(slug = []) {
  return slug.length ? `/${slug.join("/")}` : "/";
}

export function generateStaticParams() {
  return Object.keys(SEO_PAGES).map((pathname) => ({
    slug: pathname === "/" ? [] : pathname.slice(1).split("/"),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = SEO_PAGES[pathnameFromSlug(slug)];
  if (!page) return {};

  const socialTitle = page.ogTitle || page.title;
  const socialDescription = page.ogDescription || page.description;
  const languages = page.alternates
    ? Object.fromEntries(
        page.alternates.map(({ hreflang, href }) => [hreflang, href]),
      )
    : undefined;
  const image = `${ORIGIN}/og-image.jpg`;

  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: {
      canonical: page.canonical,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: page.post ? "article" : "website",
      siteName: "LabelCrop",
      title: socialTitle,
      description: socialDescription,
      url: page.canonical,
      locale: page.locale || "en_IN",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "LabelCrop Free Meesho and Flipkart Shipping Label Cropper",
        },
      ],
      ...(page.post
        ? {
            publishedTime: page.post.date,
            modifiedTime: page.post.updated || page.post.date,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [image],
    },
  };
}

export default async function RoutePage({ params }) {
  const { slug } = await params;
  const pathname = pathnameFromSlug(slug);
  const page = SEO_PAGES[pathname];
  if (!page) notFound();

  const jsonLd = JSON.stringify(createSeoSchema(page)).replace(/</g, "\\u003c");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      {["blog", "article", "bloglang"].includes(page.type) ? (
        <BlogPage page={page} />
      ) : (
        <App pathname={pathname} />
      )}
    </>
  );
}
