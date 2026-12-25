import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import light from "@/shared/assets/light.webp";
import { CheckIcon } from "@/shared/components/icons";
import { TileStage } from "../services/tile-stage";

const tones = {
  light: { card: "border-line-card bg-card text-ink", text: "text-quiet-light", icon: "text-blue" },
  blue: { card: "border-blue bg-blue text-white", text: "text-white", icon: "text-white" },
  dark: { card: "border-ink bg-ink text-mist", text: "text-soft", icon: "text-sky" },
  /** The still picture of the gradient. */
  glow: { card: "border-ink bg-ink text-white", text: "text-white", icon: "text-white" },
};

export type Step = {
  title: string;
  /** What there is at the end of the step. */
  result: string;
  text: string;
  /** What the step is made of, in a few words each. */
  parts: string[];
  tone: keyof typeof tones;
};

type StepCardProps = {
  step: Step;
  /** Its place in the stack, from 0. */
  index: number;
  /** The picture. */
  children: ReactNode;
};

/**
 * One step as a card. Where there is room the cards stack up while scrolling, and the first
 * line of each stays in view. See step-stack.css.
 */
export function StepCard({ step, index, children }: StepCardProps) {
  const { title, result, text, parts, tone } = step;
  const colors = tones[tone];

  return (
    <li style={{ "--step": index } as CSSProperties}>
      <TileStage className={`relative overflow-hidden border ${colors.card}`}>
        {tone === "glow" && (
          <Image
            className="absolute inset-0 size-full object-cover"
            src={light}
            alt=""
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        )}
        <div className="relative flex min-h-15 flex-wrap items-center justify-between gap-x-6 px-6 max-sm:pt-5 sm:px-8">
          <h3 className="flex items-baseline gap-3 text-title">
            <span className={`text-md/6 tabular-nums ${colors.text}`} aria-hidden="true">
              {index + 1}
            </span>
            {title}
          </h3>
          <p className={`text-md max-sm:w-full max-sm:pl-[21px] ${colors.text}`}>{result}</p>
        </div>
        <div className="relative grid grid-cols-1 md:h-[372px] md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-between gap-6 px-6 pt-4 pb-7 sm:px-8 md:pt-6 md:pb-8">
            <p className={`max-w-[400px] ${colors.text}`}>{text}</p>
            <ul className="flex flex-col gap-2.5">
              {parts.map((part) => (
                <li key={part} className="flex items-center gap-2.5 text-md">
                  <CheckIcon className={`size-[18px] shrink-0 ${colors.icon}`} />
                  {part}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[300px] overflow-hidden md:h-auto" aria-hidden="true">
            {children}
          </div>
        </div>
      </TileStage>
    </li>
  );
}
