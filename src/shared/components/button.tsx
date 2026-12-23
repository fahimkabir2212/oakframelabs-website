import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowIcon } from "./icons";

type Tone = "default" | "dark" | "on-blue";

function buttonClass(tone: Tone) {
  return tone === "default" ? "button" : `button ${tone}`;
}

function ButtonFace({ children }: { children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      <ArrowIcon />
    </>
  );
}

type ButtonLinkProps = Omit<ComponentProps<"a">, "href" | "className"> & {
  href: string;
  tone?: Tone;
};

/** A link that looks like a button. Links to a place on the same page stay plain anchors. */
export function ButtonLink({ href, tone = "default", children, ...props }: ButtonLinkProps) {
  const className = buttonClass(tone);

  if (href.startsWith("#")) {
    return (
      <a href={href} className={className} {...props}>
        <ButtonFace>{children}</ButtonFace>
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...props}>
      <ButtonFace>{children}</ButtonFace>
    </Link>
  );
}

export function SubmitButton({ tone = "default", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <button type="submit" className={buttonClass(tone)}>
      <ButtonFace>{children}</ButtonFace>
    </button>
  );
}
