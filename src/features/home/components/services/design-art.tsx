import Image from "next/image";
import ribbons from "@/shared/assets/ribbons.webp";
import { TileArt } from "./service-tile";

const screen =
  "relative z-1 h-[222px] flex-[0_1_142px] rounded-[14px] bg-white p-[11px] sm:h-60 sm:w-40 sm:flex-initial";
const picture = "h-[92px] w-full sm:h-[103px]";
const textLine = "mt-1.5 block h-[5px] rounded-[3px] bg-[#c9d1da]";
const titleLine = "block h-[11px] rounded-[3px] bg-[#c9d1da]";

export function DesignArt() {
  return (
    <TileArt
      className="dot-grid flex items-start justify-center gap-[18px] px-5 pt-[30px] sm:gap-6 sm:px-6 sm:pt-[34px]"
      fadeClass="after:h-15"
    >
      <div className={`connector border border-dashed border-edge ${screen}`}>
        <svg
          className={`fill-none stroke-sketch ${picture}`}
          viewBox="0 0 200 150"
          preserveAspectRatio="none"
        >
          <path vectorEffect="non-scaling-stroke" d="M1 1H199V149H1ZM1 1L199 149M199 1L1 149" />
        </svg>
        <i className={`mt-3.5 w-[74%] ${titleLine}`} />
        <i className={`mt-[7px] w-[88%] ${titleLine}`} />
        <i className={`w-[82%] ${textLine}`} />
        <i className={`w-[60%] ${textLine}`} />
        <b className="mt-3.5 block h-[29px] rounded-[15px] border border-sketch" />
      </div>
      <div className={`shadow-lift ${screen}`}>
        <Image className={`rounded-lg object-cover ${picture}`} src={ribbons} alt="" sizes="160px" />
        <strong className="mt-[11px] block text-sm/[18px] font-semibold tracking-[-0.02em] sm:text-base/5">
          Find a place
          <br />
          to work today
        </strong>
        <i className={`w-[82%] ${textLine}`} />
        <i className={`w-[60%] ${textLine}`} />
        <b className="mt-[13px] block animate-art-press [animation-delay:1650ms] rounded-[15px] bg-blue text-center text-xs/[29px] font-medium text-white">
          Book a desk
        </b>
        <div className="selection-handles animate-art-rise [animation-delay:350ms] absolute -inset-1.5 border-[1.5px] border-blue" />
        <svg
          className="absolute top-[196px] animate-art-cursor [animation-delay:650ms] right-2 size-6 sm:top-[212px] sm:right-auto sm:left-32"
          viewBox="0 0 24 24"
        >
          <path
            className="fill-orange stroke-white"
            d="M3 2L21 10.5L13 13L10 21Z"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </TileArt>
  );
}
