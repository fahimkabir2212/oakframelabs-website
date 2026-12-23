import { ButtonLink } from "@/shared/components/button";
import { LogoMark } from "@/shared/components/icons";
import { Reveal } from "@/shared/components/reveal";

export function JoinTeam() {
  return (
    <section className="relative overflow-hidden bg-blue px-gutter pt-[226px] pb-14 text-white sm:py-18">
      <LogoMark className="absolute -top-[90px] -right-[120px] size-[300px] text-ink [--corner:#fff] sm:-top-10 sm:-right-[90px] sm:size-[380px] lg:-top-[100px] lg:right-18 lg:size-[520px]" />
      <Reveal className="relative mx-auto flex max-w-page flex-col gap-5">
        <h2>Join our software team</h2>
        <p className="max-w-[400px]">
          Work on client projects and on our own products, with a team of engineers and designers.
        </p>
        <ButtonLink className="mt-2 self-start" href="/careers">
          See open roles
        </ButtonLink>
      </Reveal>
    </section>
  );
}
