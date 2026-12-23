import Image from "next/image";
import type { ReactNode } from "react";
import light from "@/shared/assets/light.webp";
import { Rows } from "@/shared/components/rows";

function Phone({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`w-[212px] shrink-0 rounded-[32px] border border-bezel bg-deep p-[7px] shadow-[0_24px_56px_rgb(0_0_0/0.5)] ${className}`}
    >
      <div className="flex flex-col gap-3 rounded-[25px] bg-mist px-[15px] pt-5 pb-4 text-xs text-ink">
        {children}
      </div>
    </div>
  );
}

/** The compact version shows one phone instead of two. */
export function BankingPicture({ height, compact = false }: { height: string; compact?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden bg-deep text-mist ${height}`}
      role="img"
      aria-label="Mobile banking app showing an account balance and recent payments"
    >
      <Image
        className="absolute inset-0 size-full object-cover"
        src={light}
        alt=""
        sizes="(max-width: 1080px) 100vw, 720px"
      />
      <div
        className={`relative flex items-start justify-center gap-7 px-4 ${
          compact ? "pt-7 sm:pt-9" : "pt-[70px] @min-[521px]:pt-[82px]"
        }`}
      >
        <Phone>
          <div>
            <small className="text-xs text-quiet-light">Main account</small>
            <strong className="block text-2xl/8 font-semibold tracking-[-0.02em]">$8,420.60</strong>
          </div>
          <div className="flex gap-2 text-center leading-9">
            <span className="flex-1 rounded-[18px] bg-blue text-white">Send</span>
            <span className="flex-1 rounded-[18px] bg-ink text-mist">Request</span>
          </div>
          <Rows
            rows={[
              { label: "Grocery store", value: "−42.10" },
              { label: "Salary", value: "+3,200.00" },
              { label: "Train ticket", value: "−18.50" },
            ]}
          />
        </Phone>
        {!compact && (
          <Phone className="hidden @min-[521px]:block">
            <strong className="block text-md/[22px] font-semibold">Your card</strong>
            <div className="flex h-26 flex-col justify-between rounded-xl bg-ink p-3.5 text-mist">
              <b>Debit</b>4021 •••• 7718
            </div>
            <Rows
              rows={[
                { label: "Online payments", value: "On" },
                { label: "Monthly limit", value: "$5,000" },
              ]}
            />
          </Phone>
        )}
      </div>
    </div>
  );
}
