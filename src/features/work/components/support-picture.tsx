import Image from "next/image";
import type { ReactNode } from "react";
import ribbons from "@/shared/assets/ribbons.webp";

function Question({ children }: { children: ReactNode }) {
  return (
    <span className="max-w-[82%] self-end rounded-[14px_14px_0_14px] bg-blue px-3.5 py-2.5 text-white">
      {children}
    </span>
  );
}

function Answer({ children }: { children: ReactNode }) {
  return (
    <span className="max-w-[82%] self-start rounded-[14px_14px_14px_0] bg-raised px-3.5 py-2.5">
      {children}
    </span>
  );
}

/** The compact version shows the first question and answer only. */
export function SupportPicture({ height, compact = false }: { height: string; compact?: boolean }) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-deep px-[clamp(20px,3vw,40px)] text-mist ${height}`}
      role="img"
      aria-label="Support assistant answering a question about an order"
    >
      <Image
        className="absolute inset-0 size-full object-cover"
        src={ribbons}
        alt=""
        sizes="(max-width: 1080px) 100vw, 720px"
      />
      <div className="relative flex w-full max-w-[380px] flex-col gap-2.5 border border-line-dark bg-ink p-4 text-sm/[21px]">
        <strong className="flex items-center gap-2.5 pb-0.5 font-medium before:size-2.5 before:rounded-full before:bg-teal">
          Support assistant
        </strong>
        <Question>Where is my order?</Question>
        <Answer>It left the warehouse this morning and should arrive on Thursday.</Answer>
        {!compact && (
          <>
            <Question>Can I change the address?</Question>
            <Answer>Yes. I’ve found order 4471. What is the new address?</Answer>
          </>
        )}
      </div>
    </div>
  );
}
