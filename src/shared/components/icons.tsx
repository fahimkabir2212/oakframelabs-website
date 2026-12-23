export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

/** The logo mark. The main shape takes the text colour, the corner takes --corner. */
export function LogoMark() {
  return (
    <svg className="mark" viewBox="64 64 384 384" aria-hidden="true">
      <path
        fill="currentColor"
        d="M303.44 69.95A192 192 0 1 0 442.05 208.56L359.31 208.56A113.68 113.68 0 1 1 303.44 152.69Z"
      />
      <path
        style={{ fill: "var(--corner, #3d6bff)" }}
        d="M332.08 64L448 64L448 179.92L394.29 179.92L394.29 117.71L332.08 117.71Z"
      />
    </svg>
  );
}
