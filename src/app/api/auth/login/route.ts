import { z } from "zod";
import { checkLogin } from "@/features/auth/server/account";
import { publicUser, startSession } from "@/features/auth/server/session";
import { readInput, route } from "@/shared/server/api";
import { email } from "@/shared/server/form-schema";

const schema = z.object({
  email,
  password: z.string({ error: "Password is required." }).min(1, "Password is required.").max(200),
});

export const POST = route(async (request) => {
  const input = await readInput(request, schema);
  const user = await checkLogin(input.email, input.password);
  await startSession(user.id, request);
  return Response.json({ user: publicUser(user) });
});
