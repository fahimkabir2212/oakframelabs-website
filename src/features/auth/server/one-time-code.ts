import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import type { CodePurpose, User } from "@/generated/prisma/client";
import { ApiError } from "@/shared/server/api";
import { getDb } from "@/shared/server/db";
import { queueEmail } from "@/shared/server/email-queue";
import { drawEmail } from "@/shared/server/email-template";
import { requireEnv } from "@/shared/server/env";

const validMinutes = 10;
const maxAttempts = 5;
const maxPerHour = 5;
const pauseMs = 60 * 1000;

export const codeSchema = z
  .string({ error: "Code is required." })
  .trim()
  .regex(/^\d{6}$/, "The code has 6 digits.");

const emails: Record<CodePurpose, { subject: string; use: string }> = {
  VERIFY_EMAIL: {
    subject: "Confirm your email address",
    use: "confirm your email address",
  },
  RESET_PASSWORD: { subject: "Reset your password", use: "set a new password" },
};

const hashCode = (code: string, userId: string, purpose: CodePurpose) =>
  createHmac("sha256", requireEnv("AUTH_SECRET")).update(`${userId}:${purpose}:${code}`).digest();

/** Emails a new code, which replaces the ones before. Does nothing if asked too often. */
export async function sendCode(user: User, purpose: CodePurpose) {
  const now = Date.now();
  const code = await getDb().$transaction(async (tx) => {
    // One request at a time for each user, or two at once would both send a code
    await tx.$queryRaw`SELECT id FROM "User" WHERE id = ${user.id} FOR UPDATE`;
    const recent = await tx.oneTimeCode.findMany({
      where: {
        userId: user.id,
        purpose,
        createdAt: { gte: new Date(now - 60 * 60 * 1000) },
      },
      orderBy: { createdAt: "desc" },
    });
    if (recent.length >= maxPerHour) return null;
    if (recent[0] && now - recent[0].createdAt.getTime() < pauseMs) return null;

    const newCode = String(randomInt(1_000_000)).padStart(6, "0");
    await tx.oneTimeCode.updateMany({
      where: { userId: user.id, purpose, usedAt: null },
      data: { usedAt: new Date(now) },
    });
    await tx.oneTimeCode.create({
      data: {
        userId: user.id,
        purpose,
        codeHash: hashCode(newCode, user.id, purpose).toString("hex"),
        expiresAt: new Date(now + validMinutes * 60 * 1000),
      },
    });
    return newCode;
  });
  if (!code) return;

  const { subject, use } = emails[purpose];
  const content = drawEmail({
    heading: subject,
    preview: `Your code works for ${validMinutes} minutes.`,
    parts: [
      { type: "text", text: `Hello ${user.name},\nUse this code to ${use}:` },
      { type: "code", code },
      { type: "note", text: `It works for ${validMinutes} minutes. Never share it with anyone.` },
    ],
    reason: `You get this email because someone asked for a code for your account. If it was not you, you can ignore it.`,
  });
  // A third retry would come after the code has expired
  await queueEmail(
    { to: user.email, subject: `${subject} | Oakframe Labs`, ...content },
    { retries: 2 },
  );
}

/** Uses up the code of this user, or refuses. */
export async function redeemCode(userId: string | undefined, purpose: CodePurpose, code: string) {
  const db = getDb();
  const wrong = new ApiError(400, "This code is wrong or has expired.", "WRONG_CODE", "code");
  if (!userId) throw wrong;
  const open = { userId, purpose, usedAt: null, expiresAt: { gt: new Date() } };
  const found = await db.oneTimeCode.findFirst({
    where: open,
    orderBy: { createdAt: "desc" },
  });
  if (!found) throw wrong;

  // Counts the try before comparing, so that many tries at once don't get around the limit
  const { count } = await db.oneTimeCode.updateMany({
    where: { ...open, id: found.id, attempts: { lt: maxAttempts } },
    data: { attempts: { increment: 1 } },
  });
  if (count === 0) throw wrong;
  if (!timingSafeEqual(hashCode(code, userId, purpose), Buffer.from(found.codeHash, "hex")))
    throw wrong;
  const used = await db.oneTimeCode.updateMany({
    where: { ...open, id: found.id },
    data: { usedAt: new Date() },
  });
  if (used.count === 0) throw wrong;
}
