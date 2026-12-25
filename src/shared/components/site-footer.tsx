import Link from "next/link";
import logo from "@/shared/assets/logo-white.svg";
import { networks, type Footer } from "@/shared/config/footer";
import { site } from "@/shared/config/site";
import { AnimatedGradient } from "./animated-gradient";
import { ButtonLink } from "./button";
import { CopyrightYear } from "./copyright-year";
import { ArrowIcon } from "./icons";
import { SocialIcon } from "./social-icon";

/** Its texts and links come from the admin panel. */
export function SiteFooter({ footer }: { footer: Footer }) {
  const { heading, buttonLabel, buttonHref, email, groups, socials } = footer;

  return (
    <footer className="bg-deep px-gutter pt-section pb-8">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="flex max-w-[440px] min-w-0 flex-col items-start gap-6 lg:shrink-0">
            <p className="max-w-[380px] text-h2 font-medium text-balance wrap-anywhere">
              {heading}
            </p>
            <ButtonLink href={buttonHref}>{buttonLabel}</ButtonLink>
            {email && (
              <a
                className="max-w-full text-md/11 wrap-anywhere underline underline-offset-[5px] hover:text-sky"
                href={`mailto:${email}`}
              >
                {email}
              </a>
            )}
            {socials.length > 0 && <SocialLinks links={socials} />}
          </div>
          {groups.length > 0 && (
            <div
              className={`grid grid-cols-2 gap-x-6 gap-y-12 ${groups.length > 2 ? "md:w-[55%] md:shrink-0 lg:flex lg:w-auto lg:shrink lg:gap-x-[clamp(32px,4vw,64px)]" : "md:flex md:shrink-0 md:gap-x-[clamp(48px,8vw,120px)]"}`}
            >
              {groups.map((group, index) => (
                <LinkList key={index} {...group} />
              ))}
            </div>
          )}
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

function LinkList({ title, links }: Footer["groups"][number]) {
  return (
    <nav className="md:max-w-[200px]" aria-label={title}>
      <h2 className="text-sm tracking-normal text-quiet-dark">{title}</h2>
      <ul className="mt-2.5">
        {links.map(({ href, label }, index) => (
          <li key={index}>
            <Link
              className="block py-2 text-md/6 text-soft transition-colors wrap-anywhere hover:text-white"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SocialLinks({ links }: { links: Footer["socials"] }) {
  return (
    <ul className="-mt-2 -ml-3 flex flex-wrap" aria-label="Social media">
      {links.map(({ network, url }, index) => (
        <li key={index}>
          <a
            className="flex size-11 items-center justify-center text-soft transition-colors hover:text-white"
            href={url}
            target="_blank"
            rel="noopener"
            aria-label={networks[network].name}
          >
            <SocialIcon network={network} className="size-5" />
          </a>
        </li>
      ))}
    </ul>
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
