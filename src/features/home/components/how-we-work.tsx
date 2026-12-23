import { Steps } from "@/shared/components/columns";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";

// Sample process. Check it before launch.
const steps = [
  { title: "Discover", text: "We define the goals, users, scope and budget with you." },
  { title: "Design", text: "You review user flows and a clickable prototype." },
  { title: "Develop", text: "We build and test in two-week sprints, with regular demos." },
  { title: "Support", text: "We launch, monitor and keep improving the software." },
];

export function HowWeWork() {
  return (
    <Section light>
      <Reveal>
        <h2>How we work</h2>
      </Reveal>
      <Steps items={steps} />
    </Section>
  );
}
