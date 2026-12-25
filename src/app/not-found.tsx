import type { Metadata } from "next";
import { NotFoundHero } from "@/shared/components/not-found-hero";
import { SiteShell } from "@/shared/components/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

/** For addresses that fit no page. */
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundHero />
    </SiteShell>
  );
}
