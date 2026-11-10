// SEO helpers. Titles, descriptions and URLs mirror the previous WordPress site
// (goldentourguide.com) so Google keeps showing the same search result after the switch.

export const SITE_URL = "https://goldentourguide.com";
export const SITE_NAME = "Golden Tour Guide";
export const DEFAULT_OG_IMAGE = "/og-image.jpg";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

/** Canonical URL for a route path, always with a trailing slash (as on the old site). */
export const canonicalUrl = (path: string) => {
  const clean = path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;
  return `${SITE_URL}${clean}`;
};

type PageSeo = {
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article" | "product";
};

/** Builds the `head` for a page: title, description, canonical, Open Graph and Twitter tags. */
export function pageHead({ path, title, description, image, type = "article" }: PageSeo) {
  const url = canonicalUrl(path);
  const img = absoluteUrl(image ?? DEFAULT_OG_IMAGE);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: type },
      { property: "og:image", content: img },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Site-wide structured data: tells Google the site name and logo. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: ["GoldenTourGuide", "goldentourguide.com"],
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "Golden Tour Guide S.L",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
        width: 512,
        height: 512,
      },
      image: absoluteUrl(DEFAULT_OG_IMAGE),
      description:
        "A dedicated and award winning travel agency providing certified guided tours, private excursions, and group tours across Spain.",
      email: "hello@goldentourguide.com",
      telephone: "+34 623 414 709",
      taxID: "B09790684",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle Rossello 132, 3-1",
        postalCode: "08036",
        addressLocality: "Barcelona",
        addressCountry: "ES",
      },
    },
  ],
};
