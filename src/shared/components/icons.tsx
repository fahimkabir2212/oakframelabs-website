type IconProps = { className?: string };

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** Crossed out while a press would hide the text again. */
export function EyeIcon({ className, crossed = false }: IconProps & { crossed?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
        <circle cx="12" cy="12" r="3" />
        {crossed && <path d="M4 20L20 4" />}
      </g>
    </svg>
  );
}

export function UploadIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 16V5M7 10l5-5 5 5M4 15v4h16v-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** The logo mark. The main shape takes the text colour, the corner takes --corner. */
export function LogoMark({ className = "size-6 shrink-0" }: IconProps) {
  return (
    <svg className={className} viewBox="64 64 384 384" aria-hidden="true">
      <path
        fill="currentColor"
        d="M303.44 69.95A192 192 0 1 0 442.05 208.56L359.31 208.56A113.68 113.68 0 1 1 303.44 152.69Z"
      />
      <path
        className="fill-(--corner,var(--color-blue))"
        d="M332.08 64L448 64L448 179.92L394.29 179.92L394.29 117.71L332.08 117.71Z"
      />
    </svg>
  );
}
