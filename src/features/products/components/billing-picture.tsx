import light from "@/shared/assets/light.webp";
import { Rows } from "@/shared/components/rows";
import { AppWindow, ProductStage } from "./product-stage";

const invoice = [
  { label: "Pro plan, 12 seats", value: "$288.00" },
  { label: "Extra storage", value: "$40.00" },
  { label: "Priority support", value: "$60.00" },
];

export function BillingPicture({ className }: { className: string }) {
  return (
    <ProductStage label="Oakframe Billing showing an invoice" image={light} className={className}>
      <AppWindow title="Invoice, March">
        <Rows rows={invoice} rowClass="py-[9px]" />
        <div className="flex items-baseline justify-between border-t border-ink pt-3 font-medium">
          Total<b className="text-xl/7 font-semibold">$388.00</b>
        </div>
      </AppWindow>
    </ProductStage>
  );
}
