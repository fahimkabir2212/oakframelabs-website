import type { ReactNode } from "react";

const spacings = {
  default: "py-section",
  /** Continues the section above it, which has the same background. */
  joined: "pb-section",
  compact: "py-[clamp(52px,5vw,72px)]",
};

type SectionProps = {
  id?: string;
  /** Light background. Quiet text, lines and form fields inside switch with it. */
  light?: boolean;
  spacing?: keyof typeof spacings;
  /** Layout of the content. Replaces the default column. */
  contentClass?: string;
  children: ReactNode;
};

export function Section({
  id,
  light = false,
  spacing = "default",
  contentClass = "flex flex-col gap-block",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`px-gutter ${spacings[spacing]} ${light ? "on-light bg-mist text-ink" : ""}`}
    >
      <div className={`mx-auto max-w-page ${contentClass}`}>{children}</div>
    </section>
  );
}
