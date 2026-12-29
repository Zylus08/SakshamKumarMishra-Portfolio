import Link from "next/link";
import { journeyMonth, journeyYears } from "@/lib/journey";
import { profile } from "@/lib/profile";

type Year = ReturnType<typeof journeyYears>[number];

function JourneyYear({ year, milestones }: Year) {
  return (
    <div className="journey-year">
      <h3 id={`journey-year-${year}`} className="journey-year-label">
        {year}
      </h3>
      <ol aria-labelledby={`journey-year-${year}`} className="journey-events">
        {milestones.map((item) => (
          <li
            className="journey-event"
            data-reveal
            data-milestone={item.id}
            id={`journey-${item.id}`}
            key={item.id}
          >
            <div className="journey-date micro">
              <time dateTime={item.start}>{journeyMonth(item.start)}</time>
              {item.end && (
                <>
                  <span aria-hidden="true"> — </span>
                  <span className="sr-only"> to </span>
                  {item.end === "present" ? (
                    <span>present</span>
                  ) : (
                    <time dateTime={item.end}>{journeyMonth(item.end)}</time>
                  )}
                </>
              )}
            </div>
            <p
              className={`journey-category micro journey-category-${item.category.toLowerCase()}`}
            >
              {item.category}
            </p>
            <h4>{item.title}</h4>
            <p className="journey-description">{item.description}</p>
            {item.link && (
              <Link className="text-link journey-link" href={item.link.href}>
                {item.link.label} <span aria-hidden="true">↗</span>
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function JourneyTimeline() {
  // Whole years fold, so a claim is never shown without its caveat.
  const years = journeyYears(profile.timeline);
  const earlier = years.slice(0, -1),
    latest = years[years.length - 1];
  return (
    <section
      className="section journey"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="journey-intro" data-reveal>
        <p className="eyebrow">03 / THE JOURNEY</p>
        <h2 id="journey-title">
          The <em>Journey.</em>
        </h2>
        <p className="section-description">
          Learning by entering the work. Research questions, shared systems, and
          the people who shaped what came next.
        </p>
        <p className="journey-caption">
          August 2024 — present
          <br />
          Ordered by start date. Several strands overlap.
        </p>
      </div>
      <div className="journey-years">
        <details className="journey-earlier">
          <summary>
            <span className="journey-show">Show</span>
            <span className="journey-hide">Hide</span> {earlier[0].year}–
            {earlier[earlier.length - 1].year}
            <span className="micro">
              {earlier.flatMap((group) => group.milestones).length} entries
            </span>
          </summary>
          {earlier.map((group) => (
            <JourneyYear key={group.year} {...group} />
          ))}
        </details>
        <JourneyYear {...latest} />
      </div>
    </section>
  );
}
