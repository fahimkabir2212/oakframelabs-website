import Image from "next/image";
import light from "@/shared/assets/light.webp";

const plans = [
  { name: "Starter", price: "$19" },
  { name: "Pro", price: "$49" },
  { name: "Team", price: "$99" },
];

/** Bar heights in percent, one for each month. */
const months = [35, 42, 40, 53, 58, 68, 77, 95];

const panel = "rounded-2xl border border-slate bg-panel shadow-[0_24px_60px_rgb(0_0_0/0.45)]";

export function SaasArt() {
  return (
    <>
      <Image
        className="absolute inset-0 size-full object-cover opacity-90"
        src={light}
        alt=""
        sizes="(max-width: 1080px) 100vw, 850px"
      />
      <div
        className="absolute inset-x-0 top-0 flex items-start gap-12 px-6 pt-7 sm:px-8 sm:pt-9"
        aria-hidden="true"
      >
        <div className={`hidden w-[250px] shrink-0 px-5 pt-[18px] pb-2.5 text-sm/[26px] sm:block ${panel}`}>
          <strong className="block pb-2.5 text-base font-semibold">Plans</strong>
          {plans.map(({ name, price }) => (
            <div
              key={name}
              className="flex justify-between border-t border-line-dark py-[11px] leading-[22px]"
            >
              {name}
              <span className="text-quiet-dark">{price}</span>
            </div>
          ))}
        </div>
        <div className={`flex-1 px-5 pt-[18px] sm:px-[26px] sm:pt-[22px] ${panel}`}>
          <div className="flex justify-between text-sm text-quiet-dark">
            Monthly revenue<b className="animate-art-pop font-medium [animation-delay:1500ms] text-[#7fd0ca]">+18%</b>
          </div>
          <strong className="block text-[28px]/[38px] font-semibold tracking-[-0.02em]">
            $64,200
          </strong>
          <div className="flex h-[134px] items-end gap-2.5 pt-4 sm:h-[226px]">
            {months.map((height, index) => (
              <i
                key={height}
                className="flex-1 origin-bottom animate-art-grow rounded-t-md bg-slate last:bg-blue"
                style={{ height: `${height}%`, animationDelay: `${450 + index * 80}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
