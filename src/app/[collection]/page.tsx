import { notFound } from "next/navigation";
import { getEntries, kinds, type Kind } from "@/lib/content";
import { Explorer } from "@/components/explorer";
import { CategoryCover } from "@/components/category-cover";
import { writingCovers } from "@/lib/assets";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/site-metadata";
import { availableDocuments } from "@/lib/asset-files";
const descriptions = {
  research: {
    title: "Questions worth pursuing.",
    intro:
      "Machine intelligence, representation, and the constraints that make research interesting.",
    search:
      "Research notes by Saksham Kumar Mishra on EEG representation learning, chess evaluation, language model inference and software analysis, with methods and limitations.",
  },
  projects: {
    title: "Thinking through building.",
    intro:
      "Experiments in machine learning, systems, and performance-oriented engineering.",
    search:
      "Projects by Saksham Kumar Mishra: C++20 systems, trading and risk simulators, machine learning and research software, with source code and stated limitations.",
  },
  writing: {
    title: "Notes from the margins.",
    intro:
      "Research notes, engineering observations, and thoughts that take the longer way home.",
    search:
      "Engineering essays by Saksham Kumar Mishra on database internals, C++ interpreters, memory safety and systems design.",
  },
};
// Unknown addresses get the static 404; content is only read at build time.
export const dynamicParams = false;
export function generateStaticParams() {
  return kinds.map((collection) => ({ collection }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!kinds.includes(collection as Kind)) return {};
  return pageMetadata(
    collection[0].toUpperCase() + collection.slice(1),
    descriptions[collection as Kind].search,
    `/${collection}`,
  );
}
export default async function Collection({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  if (!kinds.includes(collection as Kind)) notFound();
  const kind = collection as Kind;
  const copy = descriptions[kind];
  const academicCV =
    kind === "research"
      ? availableDocuments().find((doc) => doc.id === "academic")
      : undefined;
  return (
    <Reveal>
      <div className="section archive">
        <header className="page-heading">
          <p className="eyebrow">SKM / {collection.toUpperCase()}</p>
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          {academicCV && (
            <p>
              <a
                className="text-link"
                href={academicCV.file!}
                download={academicCV.downloadName}
                aria-label="Download Academic / Research CV (PDF)"
              >
                Academic / Research CV ↓
              </a>
            </p>
          )}
        </header>
        <Explorer
          kind={kind}
          covers={
            kind === "writing"
              ? writingCovers.map(({ category, photo }) => ({
                  category,
                  image: <CategoryCover photo={photo} />,
                }))
              : []
          }
          entries={getEntries(kind).map(({ body, ...entry }) => {
            void body;
            return entry;
          })}
        />
      </div>
    </Reveal>
  );
}
