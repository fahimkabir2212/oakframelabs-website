import { z } from "zod";
import { changePassword } from "@/features/auth/server/account";
import { newPassword } from "@/features/auth/server/password";
import { publicUser, startSession } from "@/features/auth/server/session";
import { readInput, route } from "@/shared/server/api";
import { email } from "@/shared/server/form-schema";

const schema = z.object({ email, password: z.string().max(200), newPassword });

/** Swaps the password, such as the one from an invitation, and signs in with the new one. */
export const POST = route(async (request) => {
  const input = await readInput(request, schema);
  const user = await changePassword(input.email, input.password, input.newPassword);
  await startSession(user.id, request);
  return Response.json({ user: publicUser(user) });
});
