import { test } from "node:test";
import assert from "node:assert/strict";
import { allEntries } from "../../src/lib/content";
import { relatedEntries } from "../../src/lib/related";
import { matchCommands } from "../../src/lib/command-search";

const entries = allEntries();
const find = (kind: string, slug: string) =>
  entries.find((e) => e.kind === kind && e.slug === slug)!;

test("essays and case studies on the same repository recommend each other first", () => {
  for (const [project, kind, slug] of [
    ["axiom", "writing", "sql-query-outgrows-memory"],
    ["praxis", "writing", "building-a-cpp-interpreter"],
    ["forge", "research", "faster-kernels-slower-training"],
    ["vectra", "research", "cpu-language-model-inference"],
  ]) {
    assert.equal(
      relatedEntries(find("projects", project), entries)[0].slug,
      slug,
    );
    assert.equal(relatedEntries(find(kind, slug), entries)[0].slug, project);
  }
});
test("recommendations never include the article itself or unverified work", () => {
  for (const entry of entries) {
    const related = relatedEntries(entry, entries);
    assert.ok(related.length <= 2);
    assert.ok(!related.includes(entry), entry.slug);
    assert.ok(
      related.every(
        (e) => e.status !== "Verification pending" && e.status !== "Draft",
      ),
      entry.slug,
    );
  }
});
test("palette search ranks titles before category and tag matches", () => {
  const commands = [
    { label: "Kamish", keywords: "Systems Rust" },
    { label: "Rust notes" },
    { label: "About" },
  ];
  assert.deepEqual(
    matchCommands(commands, " rust ").map((c) => c.label),
    ["Rust notes", "Kamish"],
  );
  assert.equal(matchCommands(commands, "").length, 3);
  assert.equal(matchCommands(commands, "unknownzz").length, 0);
});
