import type { Metadata } from "next";
import light from "@/shared/assets/light.webp";
import { ButtonLink } from "@/shared/components/button";
import { PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageHero name="not-found" image={light} flip>
      <h1>Page not found</h1>
      <p className="lead">The page you are looking for does not exist or has moved.</p>
      <div className="hero-actions">
        <ButtonLink href="/">Back to the home page</ButtonLink>
      </div>
    </PageHero>
  );
}
