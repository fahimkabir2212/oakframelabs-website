import { route } from "@/shared/server/api";
import { readQueuedEmail } from "@/shared/server/email-queue";
import { EmailRefusedError, sendEmail } from "@/shared/server/send-email";

/** Called by QStash for each email in the queue. Any error makes it try again later. */
export const POST = route(async (request) => {
  const { id, email } = await readQueuedEmail(request);
  try {
    await sendEmail(email, id);
  } catch (error) {
    if (!(error instanceof EmailRefusedError)) throw error;
    console.error("An email was refused:", error.message);
    // This status and header tell QStash that trying again is no use
    return Response.json(
      { error: error.message },
      { status: 489, headers: { "Upstash-NonRetryable-Error": "true" } },
    );
  }
  return Response.json({ message: "Sent." });
});
