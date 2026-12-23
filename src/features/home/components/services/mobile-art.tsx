import { CheckIcon, LogoMark } from "@/shared/components/icons";
import { TileArt } from "./service-tile";

export function MobileArt() {
  return (
    <TileArt>
      <div className="absolute top-[30px] left-1/2 -ml-[118px] w-[236px] rounded-[36px] bg-deep p-[7px] text-ink sm:top-10">
        <div className="h-[330px] rounded-[29px] bg-mist px-[18px] py-[22px]">
          <small className="block text-sm/5 text-quiet-light">Balance</small>
          <strong className="block text-[26px]/[34px] font-semibold tracking-[-0.02em]">
            $8,420.60
          </strong>
          <div className="mt-3.5 flex h-28 flex-col justify-between rounded-[14px] bg-ink p-3.5 text-sm/5 text-mist">
            <LogoMark />
            •••• 7718
          </div>
        </div>
      </div>
      <div className="absolute top-[184px] left-1/2 -ml-14 flex w-[212px] animate-art-rise [animation-delay:700ms] items-center gap-3 rounded-2xl bg-white p-3 text-sm/5 whitespace-nowrap text-quiet-light shadow-[0_8px_20px_rgb(5_6_8/0.22)] sm:top-[200px] sm:-ml-[30px]">
        <CheckIcon className="size-[34px] animate-art-pop [animation-delay:1100ms] shrink-0 rounded-[10px] bg-teal p-2 text-white" />
        <div>
          <b className="block font-semibold text-ink">Payment received</b>$240.00 from Maya
        </div>
      </div>
    </TileArt>
  );
}
