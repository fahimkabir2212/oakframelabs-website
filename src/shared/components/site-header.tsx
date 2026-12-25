import Link from "next/link";
import { Suspense } from "react";
import { contactLink, mainLinks } from "@/shared/config/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header
      className="absolute inset-x-0 top-0 z-10 px-gutter"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-18 max-w-page items-center justify-between md:grid md:h-22 md:grid-cols-[1fr_auto_1fr]">
        <Link className="relative z-1 justify-self-start" href="/">
          <Logo className="w-[148px] md:w-[164px]" />
        </Link>
        <Suspense>
          <SiteNav links={mainLinks}>
            <ButtonLink
              className="justify-center max-md:h-14 max-md:text-base/none md:self-center md:justify-self-end"
              href={contactLink.href}
            >
              {contactLink.label}
            </ButtonLink>
          </SiteNav>
        </Suspense>
      </div>
    </header>
  );
}
