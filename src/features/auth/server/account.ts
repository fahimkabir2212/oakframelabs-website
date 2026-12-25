import type { CodePurpose, User } from "@/generated/prisma/client";
import { ApiError } from "@/shared/server/api";
import { getDb } from "@/shared/server/db";
import { sendCode, redeemCode } from "./one-time-code";
import { hashPassword, verifyPassword } from "./password";

const maxFailedLogins = 5;
const lockMinutes = 15;

const findUser = (email: string) => getDb().user.findUnique({ where: { email } });

/** Compared with when there is no such user, so that the answer takes as long. */
let decoyHash: Promise<string> | undefined;

/** The user with this email and password. A refusal never tells if the address has an account. */
async function checkPassword(email: string, password: string): Promise<User> {
  const db = getDb();
  const wrong = new ApiError(
    401,
    `The email or password is wrong. After ${maxFailedLogins} wrong tries, signing in pauses for ${lockMinutes} minutes.`,
    "WRONG_LOGIN",
  );
  const user = await findUser(email);
  const matches = await verifyPassword(
    password,
    user?.passwordHash ?? (await (decoyHash ??= hashPassword("no such user"))),
  );
  if (!user || user.status !== "ACTIVE") throw wrong;

  const now = new Date();
  if (user.lockedUntil && user.lockedUntil > now) throw wrong;
  if (!matches) {
    const { failedLogins } = await db.user.update({
      where: { id: user.id },
      data: { failedLogins: { increment: 1 } },
    });
    if (failedLogins >= maxFailedLogins) {
      await db.user.update({
        where: { id: user.id },
        data: {
          failedLogins: 0,
          lockedUntil: new Date(now.getTime() + lockMinutes * 60 * 1000),
        },
      });
    }
    throw wrong;
  }

  if (user.tempPasswordExpiresAt && user.tempPasswordExpiresAt <= now)
    throw new ApiError(403, "This password has expired. Ask for a new invitation.");
  return user;
}

/** Checks who signs in, and that nothing has to be done first. */
export async function checkLogin(email: string, password: string): Promise<User> {
  const user = await checkPassword(email, password);
  if (user.tempPasswordExpiresAt)
    throw new ApiError(403, "Choose a password of your own first.", "NEW_PASSWORD_NEEDED");
  if (!user.emailVerifiedAt) {
    await sendCode(user, "VERIFY_EMAIL");
    throw new ApiError(
      403,
      "Confirm your email address first. We sent you a code.",
      "EMAIL_NOT_VERIFIED",
    );
  }
  return getDb().user.update({
    where: { id: user.id },
    data: { failedLogins: 0, lockedUntil: null, lastLoginAt: new Date() },
  });
}

/** Sends a code if there is such a user and they need one. */
export async function requestCode(email: string, purpose: CodePurpose) {
  const user = await findUser(email);
  if (!user || user.status !== "ACTIVE") return;
  if (purpose === "VERIFY_EMAIL" && user.emailVerifiedAt) return;
  await sendCode(user, purpose);
}

export async function verifyEmail(email: string, code: string) {
  const user = await findUser(email);
  await redeemCode(user?.id, "VERIFY_EMAIL", code);
  await getDb().user.update({ where: { email }, data: { emailVerifiedAt: new Date() } });
}

/** Saves a password that someone chose, and signs them out everywhere. */
async function savePassword(user: User, password: string) {
  const db = getDb();
  const now = new Date();
  await db.$transaction([
    db.user.update({
      where: { id: user.id },
      data: {
        passwordHash: await hashPassword(password),
        tempPasswordExpiresAt: null,
        failedLogins: 0,
        lockedUntil: null,
        // Their code or generated password came by email, so the address is theirs
        emailVerifiedAt: user.emailVerifiedAt ?? now,
      },
    }),
    db.session.updateMany({
      where: { userId: user.id, revokedAt: null },
      data: { revokedAt: now },
    }),
  ]);
}

/** Sets a new password with the code from an email. */
export async function resetPassword(email: string, code: string, password: string) {
  const user = await findUser(email);
  await redeemCode(user?.id, "RESET_PASSWORD", code);
  if (user) await savePassword(user, password);
}

/** Swaps a generated password for one of their own, which also signs them in. */
export async function changePassword(email: string, password: string, newPassword: string) {
  const user = await checkPassword(email, password);
  if (!user.tempPasswordExpiresAt)
    throw new ApiError(409, "You have a password of your own already. Sign in with that.");
  if (password === newPassword)
    throw new ApiError(
      422,
      "Choose another password than the one we sent.",
      undefined,
      "newPassword",
    );
  await savePassword(user, newPassword);
  return getDb().user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
}
