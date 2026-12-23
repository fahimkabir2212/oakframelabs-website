import ribbons from "@/shared/assets/ribbons.webp";
import { AppWindow, ProductStage } from "./product-stage";

const services = [
  { name: "Website", incident: false },
  { name: "Payments API", incident: true },
  { name: "Mobile API", incident: false },
];

export function MonitorPicture({ className }: { className: string }) {
  return (
    <ProductStage
      label="Oakframe Monitor showing the uptime of three services"
      image={ribbons}
      className={className}
    >
      <AppWindow title="All services running" dark>
        {services.map(({ name, incident }) => (
          <div className="border-t border-line-dark pt-2.5 pb-3" key={name}>
            <p className="mb-2 flex justify-between">
              {name}
              <span className="text-quiet-dark">Up</span>
            </p>
            <div className={`uptime h-[22px] ${incident ? "uptime-incident" : ""}`} />
          </div>
        ))}
      </AppWindow>
    </ProductStage>
  );
}
