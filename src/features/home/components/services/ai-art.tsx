import { CheckIcon, LogoMark } from "@/shared/components/icons";

const terms = ["12-month term", "Renews automatically", "30 days’ notice to cancel"];

export function AiArt() {
  return (
    <div className="absolute inset-x-0 top-0 px-6 pt-[22px] sm:px-8 sm:pt-9" aria-hidden="true">
      <div className="ml-auto w-fit origin-bottom-right animate-art-rise [animation-delay:400ms] rounded-[18px_18px_4px_18px] bg-blue px-[22px] py-[11px] text-md text-white">
        Summarize this contract
      </div>
      <div className="mt-2.5 animate-art-rise [animation-delay:800ms] w-[calc(100%-40px)] max-w-[340px] rounded-[4px_18px_18px_18px] border border-line-card bg-white px-5 pt-4 pb-2 text-sm shadow-lift sm:mt-4">
        <div className="flex items-center gap-2.5 pb-3 text-md font-semibold">
          <LogoMark />
          Key terms
        </div>
        <ul>
          {terms.map((term, index) => (
            <li
              key={term}
              className="flex items-center gap-2.5 border-t border-hairline py-[9px]"
            >
              <span
                className="shrink-0 animate-art-pop"
                style={{ animationDelay: `${1300 + index * 260}ms` }}
              >
                <CheckIcon className="size-[18px] text-blue" />
              </span>
              {term}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
