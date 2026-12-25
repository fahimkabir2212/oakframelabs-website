import { randomBytes, randomInt, scrypt, timingSafeEqual, type ScryptOptions } from "node:crypto";
import { z } from "zod";

/** For a new password. Signing in takes any, and just compares. */
export const newPassword = z
  .string({ error: "Password is required." })
  .min(10, "The password needs at least 10 characters.")
  .max(200, "The password is too long.");

/** Without letters and digits that look alike. */
const readable = "abcdefghjkmnpqrstuvwxyz23456789";

/** A password that is easy to copy by hand, such as "k7wd-m3xq-9hva-t2pe". */
export const generatePassword = () =>
  Array.from({ length: 4 }, () =>
    Array.from({ length: 4 }, () => readable[randomInt(readable.length)]).join(""),
  ).join("-");

const cost = { N: 2 ** 16, r: 8, p: 2 };
const keyLength = 64;

function derive(password: string, salt: Buffer, { N = 0, r = 0, p }: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(
      password.normalize("NFKC"),
      salt,
      keyLength,
      { N, r, p, maxmem: 256 * N * r },
      (error, key) => (error ? reject(error) : resolve(key)),
    );
  });
}

/** The cost is part of the hash, so that it can be raised later. */
export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const key = await derive(password, salt, cost);
  return [cost.N, cost.r, cost.p, salt.toString("base64"), key.toString("base64")].join("$");
}

export async function verifyPassword(password: string, hash: string) {
  const [N, r, p, salt, key] = hash.split("$");
  const expected = Buffer.from(key, "base64");
  const actual = await derive(password, Buffer.from(salt, "base64"), {
    N: Number(N),
    r: Number(r),
    p: Number(p),
  });
  return timingSafeEqual(actual, expected);
}
