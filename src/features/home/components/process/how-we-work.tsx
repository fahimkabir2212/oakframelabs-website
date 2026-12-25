import type { ReactNode } from "react";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { BriefArt } from "./brief-art";
import { LiveArt } from "./live-art";
import { PrototypeArt } from "./prototype-art";
import { SprintArt } from "./sprint-art";
import { StepCard, type Step } from "./step-card";

// Sample process. Check it before launch. The pictures follow one made-up project, an app
// to book desks, from its brief to the day it is live.
const steps: (Step & { art: ReactNode })[] = [
  {
    title: "Discover",
    result: "A clear scope and plan",
    text: "We talk with you and the people who will use the software. Then we write down what to build first and what can wait.",
    parts: ["Goals and users", "Features in order of priority", "Budget and plan"],
    tone: "light",
    art: <BriefArt />,
  },
  {
    title: "Design",
    result: "A prototype you can try",
    text: "You see the product before we build it. We turn each user flow into screens that you can click through and comment on.",
    parts: ["User flows and wireframes", "Clickable prototype", "Final interface design"],
    tone: "blue",
    art: <PrototypeArt />,
  },
  {
    title: "Develop",
    result: "Tested software, ready to launch",
    text: "We build in two-week sprints. Each one ends with a demo, so you see progress early and can change what comes next.",
    parts: ["A demo after every sprint", "Code reviews and testing", "Priorities set with you"],
    tone: "dark",
    art: <SprintArt />,
  },
  {
    title: "Support",
    result: "Software that keeps improving",
    text: "We put the software live, watch how it runs and fix problems. Then we improve it with what your users tell us.",
    parts: ["Launch and setup", "Monitoring and fixes", "Updates and new features"],
    tone: "glow",
    art: <LiveArt />,
  },
];

export function HowWeWork() {
  return (
    <Section light>
      <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-3">
        <h2>How we work</h2>
        <p className="max-w-[420px] text-quiet">
          Four steps from first idea to live product, with something to show you at the end of each.
        </p>
      </Reveal>
      <ol className="step-stack flex flex-col gap-4 sm:gap-6">
        {steps.map(({ art, ...step }, index) => (
          <StepCard key={step.title} step={step} index={index}>
            {art}
          </StepCard>
        ))}
      </ol>
    </Section>
  );
}
