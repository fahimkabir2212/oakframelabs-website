import Image from "next/image";
import {
  ApplicationForm,
  ChosenRoleProvider,
  RoleDetails,
  RoleFilter,
  benefits,
  hiringSteps,
  openApplication,
  roles,
  teams,
} from "@/features/careers";
import markSide from "@/features/careers/assets/mark-side.webp";
import { ButtonLink } from "@/shared/components/button";
import { Columns, Steps } from "@/shared/components/columns";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export const metadata = pageMetadata({
  title: "Software engineering and design careers",
  description:
    "Join a team of software engineers and designers working on client projects and our own products. See open roles, what working here is like and how we hire.",
  path: "/careers",
});

export default function Page() {
  return (
    <ChosenRoleProvider initialRole={roles[0]?.title ?? openApplication}>
      <BreadcrumbStructuredData name="Careers" path="/careers" />
      <PageHero sizeClass="min-h-[660px] pt-18 sm:min-h-[600px]">
        <Image
          className="absolute top-1 right-3 -z-1 h-auto w-[270px] sm:top-5 sm:right-5 sm:w-[34vw] lg:w-[min(440px,38vw)]"
          src={markSide}
          alt=""
          width={440}
          height={440}
          loading="eager"
        />
        <h1 className="max-w-[560px]">Build software with us</h1>
        <Lead className="max-w-[380px] lg:max-w-[480px]">
          Join a team of engineers and designers working on client projects and our own products.
        </Lead>
        <div className="flex pt-2">
          <ButtonLink href="#roles">View open roles</ButtonLink>
        </div>
      </PageHero>
      <PageTransition>
        <Section id="roles" light>
          <RoleFilter
            teams={teams}
            roles={roles.map((role, index) => ({
              id: role.title,
              team: role.team,
              content: <RoleDetails role={role} open={index === 0} />,
            }))}
          />
        </Section>

        <Section>
          <Reveal>
            <h2>Working at Oakframe Labs</h2>
          </Reveal>
          <Columns items={benefits} />
        </Section>

        <Section spacing="joined">
          <Reveal>
            <h2>How we hire</h2>
          </Reveal>
          <Steps items={hiringSteps} />
        </Section>

        <Section
          id="apply"
          light
          contentClass="grid grid-cols-1 gap-split md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
        >
          <Reveal>
            <h2 className="mb-3">Apply</h2>
            <p className="max-w-[360px] text-quiet">
              Tell us a little about yourself. If no role fits, send an open application.
            </p>
          </Reveal>
          <Reveal>
            <ApplicationForm />
          </Reveal>
        </Section>
      </PageTransition>
    </ChosenRoleProvider>
  );
}
