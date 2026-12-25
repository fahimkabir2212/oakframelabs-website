import { randomUUID } from "node:crypto";
import { Client, Receiver, SignatureError } from "@upstash/qstash";
import { site } from "@/shared/config/site";
import { ApiError } from "./api";
import { requireEnv } from "./env";
import { sendEmail, type Email } from "./send-email";

type QueuedEmail = { id: string; email: Email };

/** The route that QStash calls for each email. */
const sendUrl = `${site.url}/api/emails/send`;

/**
 * Hands an email to QStash, which has our own route send it and tries again if that fails:
 * after 12 seconds, 2.5 minutes and half an hour. Use fewer retries for what is soon too old.
 */
export async function queueEmail(email: Email, { retries = 3 } = {}) {
  // While developing: shows the email instead of sending it
  if (process.env.RESEND_API_KEY === "console") {
    console.log(`\nTo: ${email.to}\nSubject: ${email.subject}\n\n${email.text}\n`);
    return;
  }

  const id = randomUUID();
  // QStash can't reach a site on your own computer, so without it the email goes out at once
  if (!process.env.QSTASH_TOKEN) return sendEmail(email, id);

  const qstash = new Client({
    token: process.env.QSTASH_TOKEN,
    retry: { retries: 2 },
  });
  await qstash.publishJSON({
    url: sendUrl,
    body: { id, email } satisfies QueuedEmail,
    retries,
    // Emails can hold one-time codes, so the logs of QStash don't show them
    redact: { body: true },
  });
}

/** Reads an email that QStash brings back. Refuses anything that QStash did not sign. */
export async function readQueuedEmail(request: Request) {
  const signature = request.headers.get("upstash-signature");
  if (!signature) throw new ApiError(401, "Only our email queue can use this.");

  const body = await request.text();
  const receiver = new Receiver({
    currentSigningKey: requireEnv("QSTASH_CURRENT_SIGNING_KEY"),
    nextSigningKey: requireEnv("QSTASH_NEXT_SIGNING_KEY"),
  });
  try {
    await receiver.verify({ signature, body, url: sendUrl });
  } catch (error) {
    if (error instanceof SignatureError)
      throw new ApiError(401, "Only our email queue can use this.");
    throw error;
  }
  return JSON.parse(body) as QueuedEmail;
}
