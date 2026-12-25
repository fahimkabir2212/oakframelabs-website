import { z } from "zod";
import { verifyEmail } from "@/features/auth/server/account";
import { codeSchema } from "@/features/auth/server/one-time-code";
import { readInput, route } from "@/shared/server/api";
import { email } from "@/shared/server/form-schema";

const schema = z.object({ email, code: codeSchema });

export const POST = route(async (request) => {
  const input = await readInput(request, schema);
  await verifyEmail(input.email, input.code);
  return Response.json({ message: "Your email address is confirmed. You can sign in now." });
});
