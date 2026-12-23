import { TileArt } from "./service-tile";

const orders = [
  { number: "#2041", status: "Shipped", total: "$320" },
  { number: "#2040", status: "Packing", total: "$148" },
  { number: "#2039", status: "Shipped", total: "$96" },
  { number: "#2038", status: "Shipped", total: "$210" },
];

const windowDot = "size-[9px] rounded-full bg-line-light first:bg-orange";
const menuItem = "size-5 rounded-md bg-bezel first:bg-blue";

export function WebArt() {
  return (
    <TileArt fadeClass="after:h-18">
      <div className="absolute top-7 -right-[22px] left-6 min-w-[346px] overflow-hidden rounded-[14px] border border-line-card bg-white shadow-lift sm:top-9 sm:left-8 sm:min-w-0">
        <div className="flex h-10 items-center gap-[7px] border-b border-hairline px-4">
          <i className={windowDot} />
          <i className={windowDot} />
          <i className={windowDot} />
        </div>
        <div className="flex">
          <div className="flex h-[230px] w-[52px] shrink-0 flex-col items-center gap-3.5 bg-ink pt-[18px]">
            <i className={menuItem} />
            <i className={menuItem} />
            <i className={menuItem} />
            <i className={menuItem} />
          </div>
          <div className="flex-1 px-5 py-3.5 text-sm/[26px]">
            <strong className="block pb-2.5 text-base font-semibold">Orders</strong>
            {orders.map(({ number, status, total }, index) => (
              <div
                className="grid h-[43px] animate-art-rise grid-cols-[86px_110px_80px] items-center border-t border-hairline"
                key={number}
                style={{ animationDelay: `${450 + index * 110}ms` }}
              >
                <b className="font-medium">{number}</b>
                <span
                  className={`justify-self-start rounded-[11px] px-2.5 text-xs/[22px] font-medium ${
                    status === "Packing" ? "animate-art-status bg-[#e0e8ff] text-[#2447c4] [animation-delay:1350ms]" : "bg-[#d9eeec] text-[#1f6964]"
                  }`}
                >
                  {status}
                </span>
                {total}
              </div>
            ))}
          </div>
        </div>
      </div>
    </TileArt>
  );
}
