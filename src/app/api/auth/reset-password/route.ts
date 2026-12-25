import { z } from "zod";
import { resetPassword } from "@/features/auth/server/account";
import { codeSchema } from "@/features/auth/server/one-time-code";
import { newPassword } from "@/features/auth/server/password";
import { readInput, route } from "@/shared/server/api";
import { email } from "@/shared/server/form-schema";

const schema = z.object({ email, code: codeSchema, password: newPassword });

export const POST = route(async (request) => {
  const input = await readInput(request, schema);
  await resetPassword(input.email, input.code, input.password);
  return Response.json({ message: "Your new password is set. You can sign in now." });
});
