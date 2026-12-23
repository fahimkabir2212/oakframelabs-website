import Image from "next/image";
import ribbons from "@/shared/assets/ribbons.webp";

const services = [
  { name: "Website", incident: false },
  { name: "Payments API", incident: true },
  { name: "Mobile API", incident: false },
];

export function MonitorPicture() {
  return (
    <div className="stage" role="img" aria-label="Oakframe Monitor showing the uptime of three services">
      <Image src={ribbons} alt="" sizes="(max-width: 1080px) 100vw, 720px" />
      <div className="app monitor">
        <strong>All services running</strong>
        {services.map(({ name, incident }) => (
          <div className="service" key={name}>
            <p>
              {name}
              <span>Up</span>
            </p>
            <div className={incident ? "uptime incident" : "uptime"} />
          </div>
        ))}
      </div>
    </div>
  );
}
