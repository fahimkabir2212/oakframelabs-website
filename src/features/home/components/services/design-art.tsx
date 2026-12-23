import Image from "next/image";
import ribbons from "@/shared/assets/ribbons.webp";

export function DesignArt() {
  return (
    <div className="tile-art art-design" aria-hidden="true">
      <div className="wireframe">
        <svg viewBox="0 0 200 150" preserveAspectRatio="none">
          <path vectorEffect="non-scaling-stroke" d="M1 1H199V149H1ZM1 1L199 149M199 1L1 149" />
        </svg>
        <i className="title" style={{ width: "74%" }} />
        <i className="title" style={{ width: "88%" }} />
        <i style={{ width: "82%" }} />
        <i style={{ width: "60%" }} />
        <b />
      </div>
      <div className="finished">
        <Image src={ribbons} alt="" sizes="160px" />
        <strong>
          Find a place
          <br />
          to work today
        </strong>
        <i style={{ width: "82%" }} />
        <i style={{ width: "60%" }} />
        <b>Book a desk</b>
        <div className="selection" />
        <svg className="cursor" viewBox="0 0 24 24">
          <path
            d="M3 2L21 10.5L13 13L10 21Z"
            fill="#f2592a"
            stroke="#fff"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
