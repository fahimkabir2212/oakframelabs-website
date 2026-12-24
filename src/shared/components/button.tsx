import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowIcon } from "./icons";

const tones = {
  /** For dark and blue backgrounds. */
  default: "bg-mist text-ink",
  /** For light backgrounds. */
  dark: "bg-ink text-mist",
};

type Tone = keyof typeof tones;

const base =
  "group/button inline-flex h-11 cursor-pointer items-center gap-2 rounded-full pr-4 pl-5 text-md/none font-medium whitespace-nowrap";

function ButtonContent({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ArrowIcon className="size-4 shrink-0 transition-transform duration-250 ease-[ease] group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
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
  const classes = `${base} ${tones[tone]} ${className}`;

  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...props}>
        <ButtonContent>{children}</ButtonContent>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      <ButtonContent>{children}</ButtonContent>
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { tone?: Tone };

/** A button for something on the page. className works as on ButtonLink. */
export function Button({
  tone = "default",
  className = "self-start justify-self-start",
  children,
  ...props
}: ButtonProps) {
  return (
    <button type="button" className={`${base} ${tones[tone]} ${className}`} {...props}>
      <ButtonContent>{children}</ButtonContent>
    </button>
  );
}

export function SubmitButton(props: Omit<ButtonProps, "type">) {
  return <Button {...props} type="submit" />;
}
