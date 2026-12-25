/** The status of something in a list. What needs attention or is on the site stands out. */
export function Badge({ label, strong = false }: { label: string; strong?: boolean }) {
  return (
    // Not inline-block: with our spacing tokens that class also sets a width
    <span
      className={`inline-flex rounded-full px-2.5 text-xs/6 font-medium whitespace-nowrap ${
        strong ? "bg-blue text-white" : "bg-hairline text-quiet-light"
      }`}
    >
      {label}
    </span>
  );
}
