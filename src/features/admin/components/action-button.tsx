import type { ComponentProps } from "react";

const tones = {
  main: "bg-ink text-mist hover:bg-slate",
  quiet: "border border-edge bg-card hover:border-ink",
  danger: "border border-danger text-danger hover:bg-danger hover:text-white",
};

export type ActionTone = keyof typeof tones;

/** The look of buttons in the panel, also for links. */
export const actionClass = (tone: ActionTone = "main") =>
  `inline-flex h-10 cursor-pointer items-center justify-center rounded-full px-5 text-sm font-medium whitespace-nowrap transition-colors disabled:cursor-default disabled:opacity-50 ${tones[tone]}`;

export function ActionButton({
  tone,
  className = "",
  ...props
}: ComponentProps<"button"> & { tone?: ActionTone }) {
  return <button type="button" className={`${actionClass(tone)} ${className}`} {...props} />;
}
