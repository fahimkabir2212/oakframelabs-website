import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  RoleList,
  RoleOverview,
  findRole,
  getRoleParams,
  hiringSteps,
} from "@/features/careers";
import { Steps } from "@/shared/components/columns";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { TextLink } from "@/shared/components/text-link";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export const generateStaticParams = getRoleParams;

/** An address that isn’t here waits for its page, so that it answers with a real 404. */
export const ensureStatic = "navigation";

export async function generateMetadata({ params }: PageProps<"/careers/[id]">): Promise<Metadata> {
  const role = await findRole((await params).id);
  if (!role) notFound();

  return pageMetadata({
    title: `${role.title} job`,
    description: `${role.summary} ${role.hours}, ${role.location.toLowerCase()}.`,
    path: `/careers/${role.slug}`,
  });
}

export default async function Page({ params }: PageProps<"/careers/[id]">) {
  const role = await findRole((await params).id);
  if (!role) notFound();

  return (
    <>
      <BreadcrumbStructuredData
        trail={[
          { name: "Careers", path: "/careers" },
          { name: role.title, path: `/careers/${role.slug}` },
        ]}
      />
      <PageHero>
        <div className="flex">
          <TextLink href="/careers">All open roles</TextLink>
        </div>
        <h1 className="max-w-[640px]">{role.title}</h1>
        <Lead className="max-w-[520px]">{role.summary}</Lead>
      </PageHero>
      <PageTransition>
        <Section
          light
          contentClass="grid grid-cols-1 items-start gap-split md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,1fr)_380px]"
        >
          {/* First on phones, on the right where there is room */}
          <Reveal className="md:sticky md:top-8 md:col-start-2 md:row-start-1">
            <aside aria-label="Overview of the role">
              <RoleOverview role={role} />
            </aside>
          </Reveal>
          <Reveal className="flex flex-col gap-block md:col-start-1 md:row-start-1">
            <RoleList title="What you’ll do" items={role.duties} />
            <RoleList title="What you’ll bring" items={role.requirements} />
            <RoleList title="What we offer" items={role.offers} />
          </Reveal>
        </Section>

        <Section>
          <Reveal>
            <h2>How we hire</h2>
          </Reveal>
          <Steps items={hiringSteps} />
        </Section>
      </PageTransition>
    </>
  );
}
