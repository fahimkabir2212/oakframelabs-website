import { z } from "zod";
import { getDb } from "@/shared/server/db";
import { contactFields, limitByEmail, line, text } from "@/shared/server/form-schema";
import { notifyTeam } from "@/shared/server/notify-team";

export const messageSchema = z.object({
  ...contactFields,
  topic: line("Topic"),
  message: text("What you would like to build"),
});

export async function saveMessage(data: z.infer<typeof messageSchema>) {
  const { contactMessage } = getDb();
  const { name, email, phone, company, topic, message } = data;
  await limitByEmail((since) =>
    contactMessage.count({ where: { email, createdAt: { gte: since } } }),
  );
  const { id } = await contactMessage.create({ data });
  notifyTeam({
    subject: `Message from ${name}`,
    heading: `New message from ${name}`,
    path: `/admin/entries/messages/${id}`,
    details: { Name: name, Email: email, Phone: phone, Company: company, Topic: topic },
    message: { label: "Message", text: message },
    replyTo: email,
  });
}
