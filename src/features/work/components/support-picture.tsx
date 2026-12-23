import Image from "next/image";
import ribbons from "@/shared/assets/ribbons.webp";

/** The compact version shows the first question and answer only. */
export function SupportPicture({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="on-glow chat"
      role="img"
      aria-label="Support assistant answering a question about an order"
    >
      <Image src={ribbons} alt="" sizes="(max-width: 1080px) 100vw, 720px" />
      <div className="chat-window">
        <strong>Support assistant</strong>
        <span className="me">Where is my order?</span>
        <span>It left the warehouse this morning and should arrive on Thursday.</span>
        {!compact && (
          <>
            <span className="me">Can I change the address?</span>
            <span>Yes. I’ve found order 4471. What is the new address?</span>
          </>
        )}
      </div>
    </div>
  );
}
