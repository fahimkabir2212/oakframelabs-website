import Image from "next/image";
import light from "@/shared/assets/light.webp";

export function BillingPicture() {
  return (
    <div className="stage" role="img" aria-label="Oakframe Billing showing an invoice">
      <Image src={light} alt="" sizes="(max-width: 1080px) 100vw, 720px" />
      <div className="app">
        <strong>Invoice, March</strong>
        <div className="rows">
          <div>
            Pro plan, 12 seats<b>$288.00</b>
          </div>
          <div>
            Extra storage<b>$40.00</b>
          </div>
          <div>
            Priority support<b>$60.00</b>
          </div>
        </div>
        <div className="total">
          Total<b>$388.00</b>
        </div>
      </div>
    </div>
  );
}
