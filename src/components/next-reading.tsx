import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Entry } from "@/lib/content";

const labels: Record<Entry["kind"], string> = {
  projects: "Read the case study",
  research: "Read the research note",
  writing: "Read the essay",
};

export function NextReading({ entries }: { entries: Entry[] }) {
  if (!entries.length) return null;
  return (
    <nav className="next-reading" aria-labelledby="next-reading-title">
      <h2 id="next-reading-title">Keep reading</h2>
      <div className="personal-redirects">
        {entries.map((entry) => (
          <Link
            key={`${entry.kind}/${entry.slug}`}
            href={`/${entry.kind}/${entry.slug}`}
            className="personal-redirect"
          >
            <h3>{entry.title}</h3>
            <p>{entry.summary}</p>
            <span className="text-link">
              {labels[entry.kind]} <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
