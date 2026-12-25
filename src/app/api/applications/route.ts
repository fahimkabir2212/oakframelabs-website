import {
  applicationSchema,
  maxApplicationBytes,
  saveApplication,
} from "@/features/careers/server/save-application";
import { readInput, route } from "@/shared/server/api";

export const POST = route(async (request) => {
  await saveApplication(await readInput(request, applicationSchema, maxApplicationBytes));
  return Response.json({ message: "Thank you. Your application was sent." }, { status: 201 });
});
