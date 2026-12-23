import Image from "next/image";
import light from "@/shared/assets/light.webp";

/** The compact version shows one phone instead of two. */
export function BankingPicture({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="on-glow"
      role="img"
      aria-label="Mobile banking app showing an account balance and recent payments"
    >
      <Image src={light} alt="" sizes="(max-width: 1080px) 100vw, 720px" />
      <div className={compact ? "phones near" : "phones"}>
        <div className="phone">
          <div>
            <div>
              <small>Main account</small>
              <strong>$8,420.60</strong>
            </div>
            <div className="phone-actions">
              <span>Send</span>
              <span>Request</span>
            </div>
            <div className="rows">
              <div>
                Grocery store<b>−42.10</b>
              </div>
              <div>
                Salary<b>+3,200.00</b>
              </div>
              <div>
                Train ticket<b>−18.50</b>
              </div>
            </div>
          </div>
        </div>
        {!compact && (
          <div className="phone second">
            <div>
              <strong className="title">Your card</strong>
              <div className="bank-card">
                <b>Debit</b>4021 •••• 7718
              </div>
              <div className="rows">
                <div>
                  Online payments<b>On</b>
                </div>
                <div>
                  Monthly limit<b>$5,000</b>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
