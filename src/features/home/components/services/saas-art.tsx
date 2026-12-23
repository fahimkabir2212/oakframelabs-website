import Image from "next/image";
import type { CSSProperties } from "react";
import light from "@/shared/assets/light.webp";

const months = [35, 42, 40, 53, 58, 68, 77, 95];

export function SaasArt() {
  return (
    <>
      <Image className="tile-bg" src={light} alt="" sizes="(max-width: 1080px) 100vw, 850px" />
      <div className="tile-art art-saas" aria-hidden="true">
        <div className="plans">
          <strong>Plans</strong>
          <div>
            Starter<span>$19</span>
          </div>
          <div>
            Pro<span>$49</span>
          </div>
          <div>
            Team<span>$99</span>
          </div>
        </div>
        <div className="revenue">
          <div className="revenue-top">
            Monthly revenue<b>+18%</b>
          </div>
          <strong>$64,200</strong>
          <div className="bars">
            {months.map((height) => (
              <i key={height} style={{ "--v": `${height}%` } as CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
