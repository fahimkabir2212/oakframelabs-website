import { messageSchema, saveMessage } from "@/features/contact/server/save-message";
import { readInput, route } from "@/shared/server/api";

export const POST = route(async (request) => {
  await saveMessage(await readInput(request, messageSchema));
  return Response.json({ message: "Thank you. Your message was sent." }, { status: 201 });
});
