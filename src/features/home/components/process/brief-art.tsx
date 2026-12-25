import { CheckIcon } from "@/shared/components/icons";

const rows = [
  { label: "Goal", value: "Book a desk in a minute", onPhones: true },
  { label: "Users", value: "Office teams and visitors", onPhones: false },
];

const first = ["Search", "Booking", "Payments"];

const chip = "rounded-[11px] px-2.5 text-xs/[24px] font-medium";

/** The brief of the project, agreed point by point. */
export function BriefArt() {
  return (
    <div className="absolute inset-0">
      <div className="dot-grid absolute inset-0 md:mask-l-from-60%" />
      <div className="absolute inset-x-6 top-5 mx-auto max-w-[440px] rounded-[14px] border border-line-card bg-white px-5 pt-5 pb-12 text-sm shadow-lift sm:inset-x-10 sm:px-7 md:top-6">
        <strong className="block pb-3 text-base font-semibold">Desk booking app</strong>
        <dl>
          {rows.map(({ label, value, onPhones }, index) => (
            <div
              key={label}
              className={`flex animate-art-rise gap-4 border-t border-hairline py-2.5 ${onPhones ? "" : "max-sm:hidden"}`}
              style={{ animationDelay: `${300 + index * 160}ms` }}
            >
              <dt className="w-[66px] sm:w-[74px] shrink-0 text-quiet-light">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
          <div className="flex animate-art-rise gap-4 border-t border-hairline py-2.5 [animation-delay:620ms]">
            <dt className="w-[66px] sm:w-[74px] shrink-0 text-quiet-light">Build first</dt>
            <dd className="flex flex-wrap gap-1.5">
              {first.map((feature) => (
                <span key={feature} className={`bg-[#e0e8ff] text-[#2447c4] ${chip}`}>
                  {feature}
                </span>
              ))}
            </dd>
          </div>
          <div className="flex animate-art-rise gap-4 border-t border-hairline py-2.5 [animation-delay:780ms]">
            <dt className="w-[66px] sm:w-[74px] shrink-0 text-quiet-light">Later</dt>
            <dd className="flex flex-wrap gap-1.5">
              <span className={`border border-dashed border-edge text-quiet-light ${chip}`}>
                Reports
              </span>
              <span className={`border border-dashed border-edge text-quiet-light ${chip}`}>
                Floor map
              </span>
            </dd>
          </div>
        </dl>
      </div>
      <div className="absolute right-4 bottom-2 flex animate-art-rise items-center gap-2.5 rounded-2xl bg-ink py-2.5 pr-4 pl-2.5 text-sm font-medium text-white shadow-lift [animation-delay:1200ms] sm:right-8 sm:bottom-7">
        <CheckIcon className="size-7 animate-art-pop rounded-[9px] bg-teal p-1.5 text-white [animation-delay:1500ms]" />
        Scope agreed
      </div>
    </div>
  );
}
