import { CaseStudy, projects } from "@/features/work";
import { ButtonLink } from "@/shared/components/button";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export const metadata = pageMetadata({
  title: "Web, mobile and AI software projects",
  description:
    "See the web platforms, mobile apps and AI tools we design and build for our clients, with the brief and the solution behind each software project.",
  path: "/work",
});

export default function Page() {
  return (
    <>
      <BreadcrumbStructuredData trail={[{ name: "Work", path: "/work" }]} />
      <PageHero>
        <h1 className="max-w-[560px]">Software we have designed and built</h1>
        <Lead>Web platforms, mobile apps and AI tools for companies at different stages.</Lead>
      </PageHero>
      <PageTransition>
        <Section contentClass="flex flex-col gap-[clamp(72px,7.8vw,112px)]">
          <CaseStudy
            project={projects.analytics}
            pictureHeight="h-[400px] sm:h-[540px]"
            layout="full"
          />
          <CaseStudy project={projects.banking} pictureHeight="h-[400px] sm:h-[460px]" />
          <CaseStudy
            project={projects.support}
            pictureHeight="h-[430px] sm:h-[460px]"
            layout="flip"
          />
        </Section>

        <Section
          light
          spacing="compact"
        >
          <Reveal className="flex flex-wrap items-center justify-between gap-6">
            <h2>Have a software project in mind?</h2>
            <ButtonLink className="self-center" href="/contact" tone="dark">
              Start a project
            </ButtonLink>
          </Reveal>
        </Section>
      </PageTransition>
    </>
  );
}
