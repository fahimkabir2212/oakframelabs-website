import { AnimatedGradient } from "@/shared/components/animated-gradient";
import { ButtonLink } from "@/shared/components/button";
import {
  HeroTextTransition,
  HeroTransition,
} from "@/shared/components/page-transition";
import { TextLink } from "@/shared/components/text-link";

export function HomeHero() {
  return (
    <HeroTransition>
      <section className="relative flex min-h-[760px] overflow-hidden bg-deep px-gutter pt-18 pb-10 after:absolute after:inset-x-0 after:top-[55%] after:bottom-0 after:bg-[linear-gradient(transparent,var(--color-ink))] sm:min-h-[800px] sm:pt-22 sm:pb-14">
        <AnimatedGradient />
        <HeroTextTransition>
          <div className="relative z-1 mx-auto flex max-w-page flex-1 flex-col justify-end gap-7 sm:gap-12">
            <h1 className="max-w-[720px] first-load:animate-rise text-display">
              We design and build custom software
            </h1>
            <div className="flex first-load:animate-rise flex-col items-start justify-between gap-x-12 gap-y-8 lg:flex-row lg:items-center [animation-delay:140ms]">
              <div className="flex flex-col items-start gap-3.5 text-soft sm:flex-row sm:items-center sm:gap-9">
                <p className="max-w-[390px] text-sm md:text-base">
                  Oakframe Labs is a software firm. We build web platforms,
                  mobile apps and AI tools for our clients
                </p>
                <svg
                  className="size-6 shrink-0 rotate-90 sm:rotate-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M3 12h17M13 5l7 7-7 7" />
                </svg>
                <p className="max-w-none sm:max-w-[170px] text-sm md:text-base">
                  Alongside software products of our own
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-2 lg:flex-row-reverse">
                <ButtonLink href="/work">See our work</ButtonLink>
                <TextLink href="/products">Our products</TextLink>
              </div>
            </div>
          </div>
        </HeroTextTransition>
      </section>
    </HeroTransition>
  );
}
