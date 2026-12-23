import type { ReactNode } from "react";

const tones = {
  light: { tile: "border-line-card bg-card text-ink", text: "text-quiet-light" },
  blue: { tile: "border-blue bg-blue text-white", text: "text-white" },
  dark: { tile: "border-ink bg-ink text-mist", text: "text-soft" },
};

type ServiceTileProps = {
  title: string;
  text: string;
  tone?: keyof typeof tones;
  /** Takes two columns where there is room. */
  wide?: boolean;
  /** The picture above the text. */
  children: ReactNode;
};

export function ServiceTile({
  title,
  text,
  tone = "light",
  wide = false,
  children,
}: ServiceTileProps) {
  return (
    <article
      className={`relative h-[400px] overflow-hidden rounded-[20px] border sm:h-[440px] sm:rounded-3xl ${tones[tone].tile} ${wide ? "sm:col-span-2" : ""}`}
    >
      {children}
      <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1.5 sm:inset-x-8 sm:bottom-[30px]">
        <h3 className="text-title">{title}</h3>
        <p className={`max-w-[300px] ${tones[tone].text}`}>{text}</p>
      </div>
    </article>
  );
}

const fade =
  "after:absolute after:inset-x-0 after:bottom-0 after:bg-[linear-gradient(rgb(250_251_252/0),var(--color-card))]";

type TileArtProps = {
  className?: string;
  /** Height of the fade at the bottom edge, such as "after:h-15". */
  fadeClass?: string;
  children: ReactNode;
};

/** The picture area of a tile. Whatever does not fit is cut off at the bottom. */
export function TileArt({ className = "", fadeClass, children }: TileArtProps) {
  return (
    <div
      className={`absolute inset-x-0 top-0 h-[268px] overflow-hidden sm:h-[290px] ${fadeClass ? `${fade} ${fadeClass}` : ""} ${className}`}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
