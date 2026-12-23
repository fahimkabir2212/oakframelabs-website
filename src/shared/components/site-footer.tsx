import Link from "next/link";
import { contactLink, mainLinks, site } from "@/shared/config/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-deep px-gutter pt-[clamp(44px,4vw,56px)] pb-8">
      <div className="mx-auto max-w-page">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-5">
          <Logo />
          <nav className="flex flex-wrap gap-x-7 sm:gap-x-9" aria-label="Footer">
            {[...mainLinks, contactLink].map(({ href, label }) => (
              <Link key={href} className="text-md/11 text-soft hover:text-white" href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="mt-6 max-w-none border-t border-line-dark pt-5 text-sm text-quiet-dark sm:mt-10">
          © 2026 {site.name}
        </p>
      </div>
    </footer>
  );
}
