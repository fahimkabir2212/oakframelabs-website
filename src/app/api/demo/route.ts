import { demoRequestSchema, saveDemoRequest } from "@/features/products/server/save-demo-request";
import { readInput, route } from "@/shared/server/api";

export const POST = route(async (request) => {
  await saveDemoRequest(await readInput(request, demoRequestSchema));
  return Response.json({ message: "Thank you. Your demo request was sent." }, { status: 201 });
});
