import type { Entry } from "./content";

// Unverified and draft work is never recommended from another article.
const withheld = new Set<Entry["status"]>(["Verification pending", "Draft"]);

/** Same repository first (essay and case study), then shared tags, then category. */
export function relatedEntries(entry: Entry, entries: Entry[], limit = 2) {
  const tags = new Set(entry.tags.map((tag) => tag.toLowerCase()));
  return entries
    .filter(
      (other) =>
        !(other.kind === entry.kind && other.slug === entry.slug) &&
        !withheld.has(other.status),
    )
    .map((other) => {
      const sameRepository =
        !!entry.evidence &&
        entry.evidence.repository === other.evidence?.repository;
      const sharedTags = other.tags.filter((tag) =>
        tags.has(tag.toLowerCase()),
      ).length;
      return {
        other,
        score:
          (sameRepository ? 100 : 0) +
          sharedTags * 10 +
          (other.category === entry.category ? 5 : 0) +
          (other.featured ? 1 : 0),
      };
    })
    .filter(({ score }) => score >= 5)
    .sort(
      (a, b) => b.score - a.score || a.other.title.localeCompare(b.other.title),
    )
    .slice(0, limit)
    .map(({ other }) => other);
}
