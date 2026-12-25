import { after } from "next/server";
import { site } from "@/shared/config/site";
import { queueEmail } from "./email-queue";
import { drawEmail } from "./email-template";

type Notice = {
  subject: string;
  /** What came in, such as "New message". */
  heading: string;
  /** Where the panel lists it, such as /admin/entries/messages. */
  path: string;
  /** Empty ones are left out. */
  details: Record<string, string | null>;
  /** The long text of the form. */
  message: { label: string; text: string };
  replyTo: string;
};

/**
 * Tells the team by email that a form came in. What was sent is saved by then, so a
 * problem here is only logged, and the visitor doesn’t wait for it.
 */
export function notifyTeam({ subject, heading, path, details, message, replyTo }: Notice) {
  const to = process.env.NOTIFY_EMAIL;
  if (!to) return;
  const items = Object.entries(details).flatMap(([label, value]) =>
    value ? [{ label, value }] : [],
  );
  const email = drawEmail({
    heading,
    preview: message.text.slice(0, 140),
    parts: [
      { type: "details", items },
      { type: "message", ...message },
      { type: "button", label: "Open in the admin panel", href: `${site.url}${path}` },
      { type: "note", text: `To answer, reply to this email. It goes to ${replyTo}.` },
    ],
    reason: "You get this email because someone filled in a form on the website.",
  });
  after(async () => {
    try {
      await queueEmail({ to, subject, replyTo, ...email });
    } catch (error) {
      console.error("The team was not told about a form:", error);
    }
  });
}
