import { CheckIcon } from "@/shared/components/icons";

const facts = [
  { label: "Status", value: "Running" },
  { label: "Open problems", value: "0" },
  { label: "Next update", value: "Floor map" },
];

/** The app after its launch: how it runs, and an update that has gone out. */
export function LiveArt() {
  return (
    <>
      <div className="absolute inset-x-6 top-3 mx-auto max-w-[480px] rounded-2xl border border-slate bg-panel px-5 pt-4 pb-6 shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:inset-x-10 sm:px-6 md:top-6">
        <div className="flex items-center justify-between gap-4">
          <strong className="text-base font-semibold">Desk booking app</strong>
          <span className="flex items-center gap-2 text-sm text-[#7fd0ca]">
            <i className="size-2 animate-art-pop rounded-full bg-[#7fd0ca] [animation-delay:400ms]" />
            Live
          </span>
        </div>
        <p className="mt-2 text-xs text-quiet-dark">Bookings each day</p>
        <svg
          className="mt-1 h-[72px] w-full text-blue sm:h-[92px]"
          viewBox="0 0 400 92"
          preserveAspectRatio="none"
        >
          <path
            d="M0 91H400M0 46H400"
            className="stroke-line-dark"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="animate-art-draw [animation-delay:500ms]"
            d="M0 80C30 78 42 64 70 66S112 74 140 58S184 50 212 52S256 34 286 38S340 16 400 8"
            pathLength={1}
            strokeDasharray={1}
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
          />
        </svg>
        <dl className="mt-3 flex justify-between gap-3 border-t border-line-dark pt-3 text-sm">
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-quiet-dark">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="absolute right-4 bottom-4 flex animate-art-rise items-center gap-3 rounded-2xl bg-white p-2.5 pr-4 text-sm/5 text-quiet-light shadow-[0_8px_20px_rgb(5_6_8/0.3)] [animation-delay:1500ms] sm:right-7 sm:bottom-6">
        <CheckIcon className="size-[34px] shrink-0 animate-art-pop rounded-[10px] bg-teal p-2 text-white [animation-delay:1800ms]" />
        <div>
          <b className="block font-semibold text-ink">Update released</b>
          Faster search
        </div>
      </div>
    </>
  );
}
