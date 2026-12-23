import type { ReactNode } from "react";

type ServiceTileProps = {
  title: string;
  text: string;
  /** Extra tile classes: "blue", "dark" or "wide". */
  variant?: string;
  /** The picture above the text. */
  children: ReactNode;
};

export function ServiceTile({ title, text, variant, children }: ServiceTileProps) {
  return (
    <article className={variant ? `tile ${variant}` : "tile"}>
      {children}
      <div className="tile-text">
        <h3 className="large">{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}
