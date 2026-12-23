import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowIcon } from "./icons";

type Tone = "default" | "dark" | "on-blue";

const base =
  "group/button inline-flex cursor-pointer text-md/none font-medium whitespace-nowrap";

const tones: Record<Tone, { text: string; label: string; icon: string }> = {
  default: { text: "text-ink", label: "bg-mist", icon: "bg-blue" },
  dark: { text: "text-mist", label: "bg-ink", icon: "bg-blue" },
  "on-blue": { text: "text-ink", label: "bg-mist", icon: "bg-ink" },
};

function ButtonFace({ tone, children }: { tone: Tone; children: ReactNode }) {
  const { label, icon } = tones[tone];

  return (
    <>
      <span className={`flex h-11 items-center rounded-[22px] px-5 ${label}`}>{children}</span>
      <ArrowIcon
        className={`size-11 shrink-0 p-3.5 text-white transition-transform duration-250 ease-[ease] group-hover/button:translate-x-1 ${icon}`}
      />
    </>
  );
}

type ButtonLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  tone?: Tone;
};

/**
 * A link that looks like a button. Links to a place on the same page stay plain
 * anchors. className places the button and replaces the default placement.
 */
export function ButtonLink({
  href,
  tone = "default",
  className = "self-start justify-self-start",
  children,
  ...props
}: ButtonLinkProps) {
  const classes = `${base} ${tones[tone].text} ${className}`;

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...props}>
        <ButtonFace tone={tone}>{children}</ButtonFace>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      <ButtonFace tone={tone}>{children}</ButtonFace>
    </Link>
  );
}

export function SubmitButton({ tone = "default", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <button type="submit" className={`${base} ${tones[tone].text} self-start justify-self-start`}>
      <ButtonFace tone={tone}>{children}</ButtonFace>
    </button>
  );
}
