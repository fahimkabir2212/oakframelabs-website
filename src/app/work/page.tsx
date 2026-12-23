import type { Metadata } from "next";
import { CaseStudy, projects } from "@/features/work";
import light from "@/shared/assets/light.webp";
import { ButtonLink } from "@/shared/components/button";
import { PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Work",
  description: "Web platforms, mobile apps and AI tools designed and built by Oakframe Labs.",
};

export default function Page() {
  return (
    <>
      <PageHero name="work" image={light} flip>
        <h1>Software we have designed and built</h1>
        <p className="lead">
          Web platforms, mobile apps and AI tools for companies at different stages.
        </p>
      </PageHero>

      <section className="section">
        <div className="cases">
          <CaseStudy project={projects.analytics} layout="full" />
          <CaseStudy project={projects.banking} />
          <CaseStudy project={projects.support} layout="flip" />
        </div>
      </section>

      <section className="section light call">
        <div>
          <h2>Have a software project in mind?</h2>
          <ButtonLink href="/contact" tone="dark">
            Start a project
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
