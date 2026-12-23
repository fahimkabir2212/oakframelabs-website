import Link from "next/link";
import { contactLink, mainLinks, site } from "@/shared/config/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <div className="footer-top">
          <Logo />
          <nav aria-label="Footer">
            {[...mainLinks, contactLink].map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <p className="copyright small">© 2026 {site.name}</p>
      </div>
    </footer>
  );
}
