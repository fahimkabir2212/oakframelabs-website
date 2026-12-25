import { CheckIcon } from "@/shared/components/icons";

const card = "rounded-[10px] border border-slate bg-raised px-3 py-2.5 text-sm/5";
const column = "flex min-w-0 flex-1 flex-col gap-2.5";
const columnTitle = "text-xs text-quiet-dark";

function Done({ children }: { children: string }) {
  return (
    <span className="flex items-start gap-2">
      <CheckIcon className="mt-0.5 size-4 shrink-0 text-[#7fd0ca]" />
      {children}
    </span>
  );
}

/** The board of a sprint. One task moves on to done. */
export function SprintArt() {
  return (
    <div className="absolute inset-x-6 top-3 -bottom-px rounded-t-[14px] border border-slate bg-panel px-5 pt-4 sm:inset-x-8 md:top-6 md:left-2">
      <div className="flex items-center gap-3 pb-4">
        <strong className="text-base font-semibold">Sprint 3</strong>
        <span className="animate-art-pop rounded-[11px] bg-[#e0e8ff] px-2.5 text-xs/[22px] font-medium text-[#2447c4] [animation-delay:1700ms]">
          Demo on Friday
        </span>
      </div>
      <div className="flex gap-3">
        <div className={`${column} max-lg:hidden`}>
          <span className={columnTitle}>To do</span>
          <div className={card}>Email receipts</div>
          <div className={card}>Cancel a booking</div>
          <div className={card}>Calendar sync</div>
          <div className={card}>Invite visitors</div>
        </div>
        <div className={column}>
          <span className={columnTitle}>In progress</span>
          <div className={card}>
            Card payments
            <i className="mt-2.5 block h-1.5 overflow-hidden rounded-full bg-slate">
              <i className="block h-full w-[70%] origin-left animate-art-fill rounded-full bg-blue [animation-delay:600ms]" />
            </i>
          </div>
          <div className={card}>Team accounts</div>
          <div className={`max-sm:hidden ${card}`}>Waiting list</div>
        </div>
        <div className={`${column} relative z-1`}>
          <span className={columnTitle}>Done</span>
          <div className={card}>
            <Done>Search by date</Done>
          </div>
          <div className={card}>
            <Done>Seat picker</Done>
          </div>
          <div
            className={`animate-art-move shadow-[0_12px_28px_rgb(0_0_0/0.4)] [animation-delay:900ms] ${card} border-blue`}
          >
            <Done>Booking page</Done>
          </div>
        </div>
      </div>
    </div>
  );
}
