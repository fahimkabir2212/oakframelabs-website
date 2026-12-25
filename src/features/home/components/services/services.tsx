import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { AiArt } from "./ai-art";
import { DesignArt } from "./design-art";
import { MobileArt } from "./mobile-art";
import { SaasArt } from "./saas-art";
import { ServiceTile } from "./service-tile";
import { WebArt } from "./web-art";

export function Services() {
  return (
    <Section light>
      <Reveal className="flex flex-col items-center gap-3 text-center">
        <h2>One team for your whole product</h2>
        <p className="text-balance text-quiet">
          We design, build and support it from start to finish.
        </p>
      </Reveal>
      <div className="grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        <ServiceTile
          id="product-design"
          title="Product design"
          text="Clickable prototypes you can test before we build."
        >
          <DesignArt />
        </ServiceTile>
        <ServiceTile
          id="web-applications"
          title="Web applications"
          text="Platforms and portals built around how you work."
        >
          <WebArt />
        </ServiceTile>
        <ServiceTile
          id="mobile-apps"
          title="Mobile apps"
          text="iOS and Android, from prototype to app store."
          tone="blue"
        >
          <MobileArt />
        </ServiceTile>
        <ServiceTile
          id="saas-products"
          title="SaaS products"
          text="We help you launch, bill and grow."
          tone="dark"
          wide
        >
          <SaasArt />
        </ServiceTile>
        <ServiceTile
          id="ai-and-automation"
          title="AI and automation"
          text="Assistants that take over repetitive work."
        >
          <AiArt />
        </ServiceTile>
      </div>
    </Section>
  );
}
