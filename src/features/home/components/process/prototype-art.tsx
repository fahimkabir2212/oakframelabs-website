import Image from "next/image";
import type { ReactNode } from "react";
import ribbons from "@/shared/assets/ribbons.webp";

const bar = "block h-[7px] rounded-[4px] bg-[#c9d1da]";

/** One screen of the prototype. The last ones are cut off where there is no room. */
function Screen({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative h-[290px] w-[150px] shrink-0 rounded-[20px] bg-white p-3 text-ink shadow-[0_18px_40px_rgb(5_6_8/0.25)] ${className}`}
    >
      {children}
    </div>
  );
}

/** Leads from the button of a screen to the next one. */
function Arrow({ delay }: { delay: number }) {
  return (
    <svg
      className="mt-[150px] h-6 w-9 shrink-0 animate-art-pop text-white sm:w-11"
      style={{ animationDelay: `${delay}ms` }}
      viewBox="0 0 44 24"
      preserveAspectRatio="none"
    >
      <path d="M2 12H40M33 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/** The screens of the app, joined up, with a comment from the client. */
export function PrototypeArt() {
  return (
    <div className="absolute top-4 left-6 flex sm:left-8 md:top-9 md:left-4 lg:left-1/2 lg:-translate-x-1/2">
      <Screen>
        <strong className="block text-sm font-semibold">Find a desk</strong>
        <div className="mt-2 rounded-lg border border-line-card px-2.5 text-xs/[30px] text-quiet-light">
          Today, 2 people
        </div>
        <Image
          className="mt-2.5 h-[92px] w-full rounded-lg object-cover"
          src={ribbons}
          alt=""
          sizes="160px"
        />
        <i className={`mt-3 w-[80%] ${bar}`} />
        <i className={`mt-2 w-[55%] ${bar}`} />
        <b className="absolute inset-x-3 bottom-3 block rounded-[15px] bg-blue text-center text-xs/[30px] font-medium text-white">
          Search
        </b>
      </Screen>
      <Arrow delay={500} />
      <Screen className="animate-art-rise [animation-delay:650ms]">
        <strong className="block text-sm font-semibold">Choose a seat</strong>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {Array.from({ length: 12 }, (_, seat) => (
            <i
              key={seat}
              className={`h-9 rounded-md ${seat === 7 ? "animate-art-pop bg-blue [animation-delay:1500ms]" : "bg-hairline"}`}
            />
          ))}
        </div>
        <b className="absolute inset-x-3 bottom-3 block rounded-[15px] bg-ink text-center text-xs/[30px] font-medium text-white">
          Choose
        </b>
      </Screen>
      <Arrow delay={950} />
      <Screen className="animate-art-rise [animation-delay:1100ms]">
        <strong className="block text-sm font-semibold">You’re booked</strong>
        <div className="mt-3 rounded-lg bg-ink p-3 text-xs text-soft">
          <b className="block text-base font-semibold text-white">Desk 8</b>
          Second floor
        </div>
        <i className={`mt-4 w-[80%] ${bar}`} />
        <i className={`mt-2 w-[55%] ${bar}`} />
      </Screen>
      <div className="absolute top-[212px] left-[44px] flex animate-art-rise items-center gap-2.5 rounded-[4px_18px_18px_18px] bg-ink py-2.5 pr-4 pl-3 text-sm whitespace-nowrap text-white shadow-[0_8px_20px_rgb(5_6_8/0.3)] [animation-delay:1900ms] sm:left-[126px]">
        <span className="size-2.5 rounded-full bg-orange" />
        Can we show free desks only?
      </div>
    </div>
  );
}
