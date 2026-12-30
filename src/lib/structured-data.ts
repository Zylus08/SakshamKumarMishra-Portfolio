import { photographs } from "./assets";
import type { Entry } from "./content";
import { configuredSocials, profile } from "./profile";
import { canonicalOrigin, siteDescription } from "./site-metadata";

// Only facts already stated on the site belong here.
const personId = `${canonicalOrigin}/#person`;
const websiteId = `${canonicalOrigin}/#website`;

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: "Saksham Mishra",
        url: canonicalOrigin,
        description: siteDescription,
        ...(photographs.portrait && {
          image: canonicalOrigin + photographs.portrait.src,
        }),
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: profile.institution,
        },
        homeLocation: { "@type": "Place", name: profile.city },
        knowsAbout: profile.interests,
        sameAs: configuredSocials().map((link) => link.url),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: canonicalOrigin,
        name: profile.name,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };
}

export function entryStructuredData(entry: Entry) {
  const archive = `${canonicalOrigin}/${entry.kind}`;
  const url = `${archive}/${entry.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline: entry.title,
        description: entry.summary,
        url,
        mainEntityOfPage: url,
        image: `${canonicalOrigin}/opengraph-image`,
        inLanguage: "en",
        articleSection: entry.category,
        keywords: entry.tags,
        // Entry dates record the last evidence review, not first publication.
        ...(entry.date && { dateModified: entry.date }),
        ...(entry.code && { isBasedOn: entry.code }),
        author: {
          "@type": "Person",
          "@id": personId,
          name: profile.name,
          url: canonicalOrigin,
        },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: canonicalOrigin },
          {
            name: entry.kind[0].toUpperCase() + entry.kind.slice(1),
            item: archive,
          },
          { name: entry.title, item: url },
        ].map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...crumb,
        })),
      },
    ],
  };
}
