import { Suspense, type ReactNode } from "react";
import { getFooter } from "@/shared/server/get-footer";
import { SiteStructuredData } from "@/shared/seo/structured-data";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SmoothScroll } from "./smooth-scroll";

/** What is around every page of the website: header, footer and smooth scrolling. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const footer = await getFooter();

  return (
    <>
      <SiteStructuredData email={footer.email} socials={footer.socials} />
      {/* It asks for the address, which isn’t known yet for the page of a new job */}
      <Suspense>
        <SmoothScroll />
      </Suspense>
      <a
        className="absolute -top-15 left-4 z-20 bg-mist px-4 py-2.5 text-ink underline focus:top-4"
        href="#main"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex grow flex-col">
        {children}
      </main>
      <SiteFooter footer={footer} />
    </>
  );
}
