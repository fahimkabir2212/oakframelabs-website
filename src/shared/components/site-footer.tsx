import Link from "next/link";
import logo from "@/shared/assets/logo-white.svg";
import { contactLink, mainLinks, site } from "@/shared/config/site";
import { AnimatedGradient } from "./animated-gradient";
import { ButtonLink } from "./button";
import { CopyrightYear } from "./copyright-year";
import { ArrowIcon } from "./icons";

const serviceLinks = site.services.map(({ id, label }) => ({ href: `/#${id}`, label }));

const linkClass = "text-md/6 text-soft transition-colors hover:text-white";

export function SiteFooter() {
  return (
    <footer className="bg-deep px-gutter pt-section pb-8">
      <div className="mx-auto max-w-page">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-[1fr_auto_auto] md:gap-x-[clamp(48px,8vw,120px)]">
          <div className="col-span-2 flex flex-col items-start gap-6 md:col-span-1">
            <p className="max-w-[380px] text-h2 font-medium text-balance">
              Have software to build? Tell us about it.
            </p>
            <ButtonLink href={contactLink.href}>Start a project</ButtonLink>
            <a
              className="text-md/11 underline underline-offset-[5px] hover:text-sky"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
          </div>
          <LinkList title="Services" links={serviceLinks} />
          <LinkList title="Company" links={[...mainLinks, contactLink]} />
        </div>
        <Wordmark />
        <div className="flex items-center justify-between gap-6 border-t border-line-dark pt-4 text-sm text-quiet-dark">
          <p>
            © <CopyrightYear /> {site.name}
          </p>
          <a className="group/top flex h-11 items-center gap-2 hover:text-white" href="#top">
            Back to top
            <ArrowIcon className="size-4 -rotate-45 transition-[translate] duration-250 group-hover/top:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

type LinkListProps = { title: string; links: { href: string; label: string }[] };

function LinkList({ title, links }: LinkListProps) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm tracking-normal text-quiet-dark">{title}</h2>
      <ul className="mt-2.5">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link className={`block py-2 ${linkClass}`} href={href}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The logo across the whole footer, cut out of the gradient of the page headers. */
function Wordmark() {
  return (
    <div
      className="relative mt-16 mb-8 aspect-[3430/860] mask-contain mask-no-repeat brightness-150"
      style={{ maskImage: `url("${logo.src}")` }}
      aria-hidden="true"
    >
      <AnimatedGradient />
      {/* Keeps the letters readable where the gradient is dark */}
      <div className="absolute inset-0 bg-white/12" />
    </div>
  );
}
