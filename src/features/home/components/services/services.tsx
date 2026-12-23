import { AiArt } from "./ai-art";
import { DesignArt } from "./design-art";
import { MobileArt } from "./mobile-art";
import { SaasArt } from "./saas-art";
import { ServiceTile } from "./service-tile";
import { WebArt } from "./web-art";

export function Services() {
  return (
    <section className="section light">
      <div>
        <div className="section-intro">
          <h2>One team for your whole product</h2>
          <p className="quiet">We design, build and support it from start to finish.</p>
        </div>
        <div className="bento">
          <ServiceTile
            title="Product design"
            text="Clickable prototypes you can test before we build."
          >
            <DesignArt />
          </ServiceTile>
          <ServiceTile
            title="Web applications"
            text="Platforms and portals built around how you work."
          >
            <WebArt />
          </ServiceTile>
          <ServiceTile
            title="Mobile apps"
            text="iOS and Android, from prototype to app store."
            variant="blue"
          >
            <MobileArt />
          </ServiceTile>
          <ServiceTile
            title="SaaS products"
            text="We help you launch, bill and grow."
            variant="wide dark"
          >
            <SaasArt />
          </ServiceTile>
          <ServiceTile title="AI and automation" text="Assistants that take over repetitive work.">
            <AiArt />
          </ServiceTile>
        </div>
      </div>
    </section>
  );
}
