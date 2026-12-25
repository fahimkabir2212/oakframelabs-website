import { z } from "zod";
import { generatePassword, hashPassword } from "@/features/auth/server/password";
import { getCurrentUser } from "@/features/auth/server/session";
import { site } from "@/shared/config/site";
import { ApiError } from "@/shared/server/api";
import { queueEmail } from "@/shared/server/email-queue";
import { drawEmail } from "@/shared/server/email-template";
import { email, line } from "@/shared/server/form-schema";
import { getAdminDb, notFoundError } from "./admin";

const validDays = 7;

export const memberSchema = z.object({ name: line("Name"), email });

/** Everyone who can open the panel. Customers have accounts too, but are not in the team. */
export async function listTeam() {
  const db = await getAdminDb();
  const me = await getCurrentUser();
  const members = await db.user.findMany({
    where: { role: "ADMIN" },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, email: true, tempPasswordExpiresAt: true, lastLoginAt: true },
  });
  return members.map(({ tempPasswordExpiresAt, ...member }) => ({
    ...member,
    isMe: member.id === me?.id,
    invitation: !tempPasswordExpiresAt
      ? null
      : tempPasswordExpiresAt > new Date()
        ? ("open" as const)
        : ("expired" as const),
  }));
}

/** A new password that only works for choosing another, and how to save it. */
async function makePassword() {
  const password = generatePassword();
  const tempPasswordExpiresAt = new Date(Date.now() + validDays * 24 * 60 * 60 * 1000);
  return { password, data: { passwordHash: await hashPassword(password), tempPasswordExpiresAt } };
}

type Invitation = { name: string; email: string; password: string };

/** `origin` is the address of the site that the panel is open on. */
async function sendInvitation({ name, email: to, password }: Invitation, origin: string) {
  const content = drawEmail({
    heading: "Welcome to the team",
    preview: "Your sign-in details for the admin panel.",
    parts: [
      {
        type: "text",
        text: `Hello ${name},\nYou can now use the admin panel of ${site.name}. Here is how to sign in:`,
      },
      {
        type: "details",
        items: [
          { label: "Email", value: to },
          { label: "Password", value: password, mono: true },
        ],
      },
      { type: "button", label: "Sign in", href: `${origin}/admin/login` },
      {
        type: "note",
        text: `You will choose a password of your own when you first sign in. This one works for ${validDays} days.`,
      },
    ],
    reason:
      "You get this email because an admin added you to the team. If you did not expect it, you can ignore it.",
  });
  try {
    await queueEmail({ to, subject: "Your account for the Oakframe Labs admin panel", ...content });
  } catch (error) {
    console.error("An invitation was not sent:", error);
    throw new ApiError(502, "The email could not be sent. Please try again.");
  }
}

/** Adds an admin and emails them a generated password. */
export async function addMember(input: z.infer<typeof memberSchema>, origin: string) {
  const db = await getAdminDb();
  const existing = await db.user.findUnique({ where: { email: input.email } });
  if (existing)
    throw new ApiError(
      409,
      existing.role === "ADMIN"
        ? "This person is in the team already."
        : "This address already has a customer account.",
      undefined,
      "email",
    );

  const { password, data } = await makePassword();
  const { id } = await db.user.create({ data: { ...input, ...data, role: "ADMIN" } });
  try {
    await sendInvitation({ ...input, password }, origin);
  } catch (error) {
    // Nobody would know the password
    await db.user.delete({ where: { id } });
    throw error;
  }
}

/** Emails a new password. The one before stops working. */
export async function inviteAgain(id: string, origin: string) {
  const db = await getAdminDb();
  const { password, data } = await makePassword();
  const [user] = await db.user.updateManyAndReturn({
    where: { id, role: "ADMIN", tempPasswordExpiresAt: { not: null } },
    data: { ...data, failedLogins: 0, lockedUntil: null },
  });
  if (!user) throw new ApiError(409, "This person has joined already, or was removed.");
  await sendInvitation({ ...user, password }, origin);
}

/** Deletes the account, which signs them out everywhere. */
export async function removeMember(id: string) {
  const db = await getAdminDb();
  // This way there is always an admin left
  if ((await getCurrentUser())?.id === id) throw new ApiError(400, "You can’t remove yourself.");
  const { count } = await db.user.deleteMany({ where: { id, role: "ADMIN" } });
  if (count === 0) throw notFoundError();
}
