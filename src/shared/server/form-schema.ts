import { z } from "zod";
import { ApiError } from "./api";

/** One line of text. */
export const line = (label: string, max = 120) =>
  z
    .string({ error: `${label} is required.` })
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(z.string().min(1, `${label} is required.`).max(max, `${label} is too long.`));

/** Text over several lines. */
export const text = (label: string, max = 5000) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`)
    .max(max, `${label} is too long.`);

/** A line that may stay empty, and is null then. */
export const optionalLine = (label: string, max = 120) =>
  z
    .string()
    .optional()
    .transform((value) => value?.replace(/\s+/g, " ").trim() || null)
    .pipe(z.string().max(max, `${label} is too long.`).nullable());

export const email = z
  .string({ error: "Email is required." })
  .trim()
  .toLowerCase()
  .max(254, "Email is too long.")
  .pipe(z.email("Enter a valid email address."));

/** Who is asking: the fields of ContactFields. */
export const contactFields = {
  name: line("Name"),
  email,
  phone: z
    .string({ error: "Phone number is required." })
    .trim()
    .regex(/^[0-9+().\- ]{7,20}$/, "Enter a phone number, such as +1 555 010 0199."),
  company: optionalLine("Company"),
};

const hourlyLimit = 5;

/** Stops one address from filling up a form. count tells how many came since then. */
export async function limitByEmail(count: (since: Date) => Promise<number>) {
  if ((await count(new Date(Date.now() - 60 * 60 * 1000))) >= hourlyLimit)
    throw new ApiError(429, "We already have several messages from you. Please try again later.");
}
