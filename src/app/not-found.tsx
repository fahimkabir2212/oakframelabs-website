import type { Metadata } from "next";
import { ButtonLink } from "@/shared/components/button";
import { Lead, PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageHero>
      <h1 className="max-w-[560px]">Page not found</h1>
      <Lead>The page you are looking for does not exist or has moved.</Lead>
      <div className="flex pt-2">
        <ButtonLink href="/">Back to the home page</ButtonLink>
      </div>
    </PageHero>
  );
}
