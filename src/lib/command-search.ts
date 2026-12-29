export type Command = { label: string; href?: string; keywords?: string };

/** Title matches come first; category and tag matches follow in catalogue order. */
export function matchCommands(commands: Command[], query: string) {
  const search = query.trim().toLowerCase();
  if (!search) return commands;
  const byLabel = commands.filter((c) =>
    c.label.toLowerCase().includes(search),
  );
  const byKeyword = commands.filter(
    (c) => !byLabel.includes(c) && c.keywords?.toLowerCase().includes(search),
  );
  return [...byLabel, ...byKeyword];
}
