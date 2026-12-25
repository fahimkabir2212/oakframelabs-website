import { after } from "next/server";
import { z } from "zod";
import { requestCode } from "@/features/auth/server/account";
import { readInput, route } from "@/shared/server/api";
import { email } from "@/shared/server/form-schema";

const schema = z.object({ email });

export const POST = route(async (request) => {
  const input = await readInput(request, schema);
  // After the answer, so that its speed doesn't tell whether the address has an account
  after(() => requestCode(input.email, "RESET_PASSWORD"));
  return Response.json({ message: "If this address has an account, a code is on its way." });
});
