// An S drawn as a sigmoid in a measuring frame. The icon files use the same paths;
// change them together through scripts/generate-identity.mjs.
export function BrandMark() {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 48 48"
      width="32"
      height="32"
      aria-hidden="true"
    >
      <path d="M7 17V7h10M41 31v10H31" />
      <path className="mark-accent" d="M9 36c18 0 12-24 30-24" pathLength={1} />
    </svg>
  );
}
