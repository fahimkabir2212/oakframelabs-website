import { CheckIcon, LogoMark } from "@/shared/components/icons";

const terms = ["12-month term", "Renews automatically", "30 days’ notice to cancel"];

export function AiArt() {
  return (
    <div className="tile-art art-ai" aria-hidden="true">
      <div className="ask">Summarize this contract</div>
      <div className="answer">
        <div>
          <LogoMark />
          Key terms
        </div>
        <ul>
          {terms.map((term) => (
            <li key={term}>
              <CheckIcon />
              {term}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
