import type { Metadata } from "next";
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
import ribbons from "@/shared/assets/ribbons.webp";
import { ButtonLink } from "@/shared/components/button";
import { Columns, Steps } from "@/shared/components/columns";
import { PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles at Oakframe Labs, what working here is like and how we hire.",
};

export default function Page() {
  return (
    <ChosenRoleProvider initialRole={roles[0]?.title ?? openApplication}>
      <PageHero name="careers" image={ribbons} flip>
        <Image className="hero-mark" src={markSide} alt="" width={440} height={440} loading="eager" />
        <h1>Build software with us</h1>
        <p className="lead">
          Join a team of engineers and designers working on client projects and our own products.
        </p>
        <div className="hero-actions">
          <ButtonLink href="#roles">View open roles</ButtonLink>
        </div>
      </PageHero>

      <section className="section light" id="roles">
        <div>
          <RoleFilter
            teams={teams}
            roles={roles.map((role, index) => ({
              id: role.title,
              team: role.team,
              content: <RoleDetails role={role} open={index === 0} />,
            }))}
          />
        </div>
      </section>

      <section className="section">
        <div>
          <h2>Working at Oakframe Labs</h2>
          <Columns items={benefits} />
        </div>
      </section>

      <section className="section joined">
        <div>
          <h2>How we hire</h2>
          <Steps items={hiringSteps} />
        </div>
      </section>

      <section className="section light" id="apply">
        <div className="apply">
          <div>
            <h2>Apply</h2>
            <p className="quiet">
              Tell us a little about yourself. If no role fits, send an open application.
            </p>
          </div>
          <ApplicationForm />
        </div>
      </section>
    </ChosenRoleProvider>
  );
}
