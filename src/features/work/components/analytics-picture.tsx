const line =
  "M0 118 L55 108 L109 112 L164 92 L218 96 L273 78 L327 82 L382 62 L436 66 L491 48 L545 40 L600 24";

const menu = ["Overview", "Customers", "Revenue", "Reports", "Settings"];
const months = ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];

const figure =
  "border border-line-dark p-2.5 text-xs whitespace-nowrap text-quiet-dark @min-[561px]:px-4 @min-[561px]:py-3.5";
const figureValue =
  "block text-[17px]/[26px] font-medium text-mist @min-[561px]:text-[22px]/[30px]";

/** Adapts to the width of its frame, not of the screen. */
export function AnalyticsPicture({ height }: { height: string }) {
  return (
    <div
      className={`flex overflow-hidden bg-panel text-mist ${height}`}
      role="img"
      aria-label="Analytics dashboard with key figures and a rising chart of active users"
    >
      <div className="hidden w-[168px] shrink-0 border-r border-line-dark px-4 py-6 text-sm text-quiet-dark @min-[561px]:block">
        {menu.map((item) => (
          <span
            key={item}
            className="mb-1 block px-3 py-2 first:bg-raised first:font-medium first:text-white"
          >
            {item}
          </span>
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3.5 px-3.5 py-[18px] @min-[561px]:gap-5 @min-[561px]:py-[26px] @min-[561px]:pr-8 @min-[561px]:pl-7">
        <strong className="text-lg font-medium">Overview</strong>
        <div className="grid grid-cols-3 gap-2 @min-[561px]:gap-3">
          <div className={figure}>
            Active users<b className={figureValue}>18,240</b>
          </div>
          <div className={figure}>
            Sign-ups<b className={figureValue}>1,306</b>
          </div>
          <div className={figure}>
            <span className="hidden @min-[561px]:inline">Monthly revenue</span>
            <span className="@min-[561px]:hidden">Revenue</span>
            <b className={figureValue}>$64.2k</b>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 flex-col gap-2.5 text-sm text-[#d5dbe3]">
          Active users this year
          <svg
            className="min-h-0 w-full flex-1"
            viewBox="0 0 600 150"
            preserveAspectRatio="none"
          >
            <path
              className="stroke-line-dark"
              d="M0 10H600M0 56H600M0 102H600M0 149H600"
              vectorEffect="non-scaling-stroke"
            />
            <path className="fill-blue" d={`${line} L600 149 L0 149Z`} fillOpacity="0.16" />
            <path
              className="fill-none stroke-blue"
              d={line}
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="flex justify-between text-xs text-quiet-dark">
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
