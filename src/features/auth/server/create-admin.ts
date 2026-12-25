import { getDb } from "@/shared/server/db";
import { email, line } from "@/shared/server/form-schema";
import { hashPassword, newPassword } from "./password";

/** For our own scripts: makes an admin with a password. Returns the email address. */
export async function createAdmin(input: { name: string; email: string; password: string }) {
  const db = getDb();
  const name = line("Name").parse(input.name);
  const address = email.parse(input.email);
  const password = newPassword.parse(input.password);
  if (await db.user.findUnique({ where: { email: address } }))
    throw new Error("This email address already has an account.");
  await db.user.create({
    data: {
      name,
      email: address,
      passwordHash: await hashPassword(password),
      role: "ADMIN",
      // Whoever can run our scripts is trusted with the address too
      emailVerifiedAt: new Date(),
    },
  });
  return address;
}
