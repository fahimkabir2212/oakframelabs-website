import type { ReactNode } from "react";
import { Reveal } from "@/shared/components/reveal";
import { TileStage } from "./tile-stage";

const tones = {
  light: {
    tile: "border-line-card bg-card text-ink",
    text: "text-quiet-light",
  },
  blue: { tile: "border-blue bg-blue text-white", text: "text-white" },
  dark: { tile: "border-ink bg-ink text-mist", text: "text-soft" },
};

type ServiceTileProps = {
  /** The footer links to it. */
  id: string;
  title: string;
  text: string;
  tone?: keyof typeof tones;
  /** Takes two columns where there is room. */
  wide?: boolean;
  /** The picture above the text. */
  children: ReactNode;
};

export function ServiceTile({
  id,
  title,
  text,
  tone = "light",
  wide = false,
  children,
}: ServiceTileProps) {
  return (
    <Reveal id={id} className={`group/tile scroll-mt-10 ${wide ? "sm:col-span-2" : ""}`}>
      <TileStage
        className={`relative h-[400px] overflow-hidden border transition-[translate,box-shadow] duration-500 ease-smooth group-hover/tile:shadow-lift motion-safe:group-hover/tile:-translate-y-1.5 sm:h-[440px] ${tones[tone].tile}`}
      >
        {children}
        <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1.5 sm:inset-x-8 sm:bottom-[30px]">
          <h3 className="text-title">{title}</h3>
          <p className={`max-w-[300px] ${tones[tone].text}`}>{text}</p>
        </div>
      </TileStage>
    </Reveal>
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
      className={`absolute inset-x-0 top-0 h-[268px] overflow-hidden transition-[scale] duration-700 ease-smooth motion-safe:group-hover/tile:scale-[1.03] sm:h-[290px] ${fadeClass ? `${fade} ${fadeClass}` : ""} ${className}`}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
