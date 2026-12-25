import { after } from "next/server";
import { queueEmail } from "./email-queue";

/**
 * Tells the team by email that a form came in. What was sent is saved by then, so a
 * problem here is only logged, and the visitor doesn’t wait for it.
 */
export function notifyTeam(
  subject: string,
  fields: Record<string, string | null>,
  replyTo: string,
) {
  const to = process.env.NOTIFY_EMAIL;
  if (!to) return;
  const text = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n\n");
  after(async () => {
    try {
      await queueEmail({ to, subject, text, replyTo });
    } catch (error) {
      console.error("The team was not told about a form:", error);
    }
  });
}
