import Link from "next/link";
import { contactLink, mainLinks } from "@/shared/config/site";
import { ButtonLink } from "./button";
import { Logo } from "./logo";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="bar">
        <Link className="logo" href="/">
          <Logo />
        </Link>
        <SiteNav links={mainLinks}>
          <ButtonLink href={contactLink.href}>{contactLink.label}</ButtonLink>
        </SiteNav>
      </div>
    </header>
  );
}
