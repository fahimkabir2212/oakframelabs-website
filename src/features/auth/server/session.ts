import { createHash, randomBytes } from "node:crypto";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import { cache } from "react";
import type { User, UserRole } from "@/generated/prisma/client";
import { ApiError } from "@/shared/server/api";
import { getDb } from "@/shared/server/db";
import { requireEnv } from "@/shared/server/env";
import { accessCookie, refreshCookie, signedInCookie } from "../cookie-names";

const accessSeconds = 15 * 60;
const sessionSeconds = 30 * 24 * 60 * 60;
/** Two tabs may refresh at the same moment. That is not a stolen token. */
const reuseGraceMs = 10 * 1000;

const signingKey = () => new TextEncoder().encode(requireEnv("AUTH_SECRET"));
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

/** What the browser may know about a user. */
export const publicUser = ({ id, name, email, role }: User) => ({ id, name, email, role });

async function setCookies(sessionId: string, refreshToken: string, expiresAt: Date) {
  const accessToken = await new SignJWT({ sid: sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${accessSeconds}s`)
    .sign(signingKey());
  const store = await cookies();
  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  } as const;
  store.set(accessCookie, accessToken, { ...options, path: "/", maxAge: accessSeconds });
  // Only sent to the sign-in APIs, which are the only ones that need it
  store.set(refreshCookie, refreshToken, { ...options, path: "/api/auth", expires: expiresAt });
  store.set(signedInCookie, "1", { ...options, path: "/", expires: expiresAt });
}

async function clearCookies() {
  const store = await cookies();
  store.delete({ name: accessCookie, path: "/" });
  store.delete({ name: refreshCookie, path: "/api/auth" });
  store.delete({ name: signedInCookie, path: "/" });
}

export async function startSession(userId: string, request: Request) {
  const refreshToken = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionSeconds * 1000);
  const session = await getDb().session.create({
    data: {
      userId,
      expiresAt,
      userAgent: request.headers.get("user-agent")?.slice(0, 300),
      ipAddress: request.headers.get("x-forwarded-for")?.split(",")[0].trim().slice(0, 45),
      refreshTokens: { create: { tokenHash: hashToken(refreshToken), expiresAt } },
    },
  });
  await setCookies(session.id, refreshToken, expiresAt);
}

/** Swaps the refresh token for a new one, and gives a new access token with it. */
export async function refreshSession() {
  const db = getDb();
  const token = (await cookies()).get(refreshCookie)?.value;
  const signedOut = new ApiError(401, "Please sign in again.", "SIGNED_OUT");
  if (!token) {
    await clearCookies();
    throw signedOut;
  }

  const now = new Date();
  const found = await db.refreshToken.findUnique({
    where: { tokenHash: hashToken(token) },
    include: { session: { include: { user: true } } },
  });
  if (!found) {
    await clearCookies();
    throw signedOut;
  }
  const { session } = found;
  if (session.revokedAt || session.expiresAt <= now || session.user.status !== "ACTIVE") {
    await clearCookies();
    throw signedOut;
  }

  // Of two requests with the same token, only one gets past this
  const { count } = await db.refreshToken.updateMany({
    where: { id: found.id, usedAt: null },
    data: { usedAt: now },
  });
  if (count === 0) {
    if (!found.usedAt || now.getTime() - found.usedAt.getTime() < reuseGraceMs)
      throw new ApiError(409, "Already refreshed. Try again.", "ALREADY_REFRESHED");
    // Someone else has used it before: end the session for both
    await db.session.update({ where: { id: session.id }, data: { revokedAt: now } });
    await clearCookies();
    throw signedOut;
  }

  const refreshToken = randomBytes(32).toString("base64url");
  await db.refreshToken.create({
    data: {
      sessionId: session.id,
      tokenHash: hashToken(refreshToken),
      expiresAt: session.expiresAt,
    },
  });
  await setCookies(session.id, refreshToken, session.expiresAt);
  return session.user;
}

export async function endSession() {
  const db = getDb();
  const token = (await cookies()).get(refreshCookie)?.value;
  if (token) {
    await db.session.updateMany({
      where: { revokedAt: null, refreshTokens: { some: { tokenHash: hashToken(token) } } },
      data: { revokedAt: new Date() },
    });
  }
  await clearCookies();
}

/**
 * The user who is signed in, or null. Also asks the database, so that a disabled user
 * or an ended session is out at once and not when the access token expires.
 */
export const getCurrentUser = cache(async () => {
  const token = (await cookies()).get(accessCookie)?.value;
  if (!token) return null;
  let sessionId: unknown;
  try {
    const { payload } = await jwtVerify(token, signingKey(), { algorithms: ["HS256"] });
    sessionId = payload.sid;
  } catch {
    return null;
  }
  if (typeof sessionId !== "string") return null;
  const session = await getDb().session.findUnique({
    where: { id: sessionId },
    include: { user: true },
  });
  if (!session || session.revokedAt || session.expiresAt <= new Date()) return null;
  return session.user.status === "ACTIVE" ? session.user : null;
});

/** For APIs that need someone signed in, such as requireUser("ADMIN"). */
export async function requireUser(role?: UserRole) {
  const user = await getCurrentUser();
  if (!user) throw new ApiError(401, "Please sign in.", "SIGNED_OUT");
  if (role && user.role !== role) throw new ApiError(403, "You don’t have access to this.");
  return user;
}
