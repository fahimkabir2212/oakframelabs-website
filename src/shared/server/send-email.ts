import { requireEnv } from "./env";

export type Email = {
  to: string;
  subject: string;
  text: string;
  html?: string;
  /** Where an answer goes, such as to the person who filled in a form. */
  replyTo?: string;
};

/** Resend refused the email for a reason that stays, such as a wrong key. */
export class EmailRefusedError extends Error {}

/** Sends one email with Resend. `id` stops a second try from sending it twice. */
export async function sendEmail({ to, subject, text, html, replyTo }: Email, id: string) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${requireEnv("RESEND_API_KEY")}`,
      "Content-Type": "application/json",
      "Idempotency-Key": id,
    },
    body: JSON.stringify({
      from: requireEnv("EMAIL_FROM"),
      to,
      subject,
      text,
      html,
      reply_to: replyTo,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (response.ok) return;

  const problem = (await response.json().catch(() => null)) as {
    message?: string;
  } | null;
  const message = `Resend answered ${response.status}: ${problem?.message ?? "no reason given"}`;
  const isPassing = response.status >= 500 || [408, 409, 429].includes(response.status);
  throw isPassing ? new Error(message) : new EmailRefusedError(message);
}
