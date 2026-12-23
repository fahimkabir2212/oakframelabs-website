import { ButtonLink } from "@/shared/components/button";
import { LogoMark } from "@/shared/components/icons";

export function JoinTeam() {
  return (
    <section className="join">
      <LogoMark />
      <div>
        <h2>Join our software team</h2>
        <p>
          Work on client projects and on our own products, with a team of engineers and designers.
        </p>
        <ButtonLink href="/careers" tone="on-blue">
          See open roles
        </ButtonLink>
      </div>
    </section>
  );
}
