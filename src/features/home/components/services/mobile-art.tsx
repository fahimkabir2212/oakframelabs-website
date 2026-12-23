import { CheckIcon, LogoMark } from "@/shared/components/icons";

export function MobileArt() {
  return (
    <div className="tile-art" aria-hidden="true">
      <div className="phone-large">
        <div>
          <small>Balance</small>
          <strong>$8,420.60</strong>
          <div className="bank-card">
            <LogoMark />
            •••• 7718
          </div>
        </div>
      </div>
      <div className="notice">
        <CheckIcon />
        <div>
          <b>Payment received</b>$240.00 from Maya
        </div>
      </div>
    </div>
  );
}
