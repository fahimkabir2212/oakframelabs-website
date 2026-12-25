import { z } from "zod";
import { getDb } from "@/shared/server/db";
import { contactFields, limitByEmail, line, text } from "@/shared/server/form-schema";
import { notifyTeam } from "@/shared/server/notify-team";

export const demoRequestSchema = z.object({
  ...contactFields,
  product: line("Product"),
  message: text("What you would like to see"),
});

export async function saveDemoRequest(input: z.infer<typeof demoRequestSchema>) {
  const { demoRequest, product: products } = getDb();
  const { product: productName, ...data } = input;
  const { name, email, phone, company, message } = data;
  await limitByEmail((since) => demoRequest.count({ where: { email, createdAt: { gte: since } } }));
  const product = await products.findFirst({ where: { name: productName }, select: { id: true } });
  const { id } = await demoRequest.create({
    data: { ...data, productName, productId: product?.id },
  });
  notifyTeam({
    subject: `Demo of ${productName} for ${name}`,
    heading: `${name} asked for a demo`,
    path: `/admin/entries/demos/${id}`,
    details: { Name: name, Email: email, Phone: phone, Company: company, Product: productName },
    message: { label: "Message", text: message },
    replyTo: email,
  });
}
