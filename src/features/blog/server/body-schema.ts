import { z } from "zod";
import { markTypes, nodeTypes, plainText, type BodyNode } from "../data/post-body";

const mark = z
  .object({ type: z.enum(markTypes), attrs: z.object({ href: z.string().max(2000) }).optional() })
  .refine(
    ({ type, attrs }) =>
      type !== "link" || /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(attrs?.href ?? ""),
    "A link in the text has to start with https://, mailto: or /.",
  );

const size = z.number().int().positive().max(20_000).nullish();

const node: z.ZodType<BodyNode> = z
  .object({
    type: z.enum(nodeTypes, "The text has a part that the blog can’t show."),
    text: z.string().optional(),
    marks: z.array(mark).optional(),
    attrs: z
      .object({
        level: z.number().int().min(2).max(3).optional(),
        start: z.number().int().min(0).optional(),
        src: z.string().max(500).optional(),
        alt: z.string().max(200, "A description of a picture is too long.").nullish(),
        width: size,
        height: size,
      })
      .optional(),
    get content() {
      return z.array(node).optional();
    },
  })
  .refine(
    ({ type, attrs }) => type !== "image" || attrs?.src?.startsWith("https://res.cloudinary.com/"),
    "Add pictures to the text with the picture button.",
  );

/** The most that the text of a post can be. */
export const maxBodyBytes = 400 * 1024;

/** The text of a post: JSON from the editor. Leaves out whatever the site doesn't know. */
export const postBody = z
  .string({ error: "The text is required." })
  .min(1, "The text is required.")
  .max(maxBodyBytes, "The text is too long.")
  .transform((value, context) => {
    try {
      return JSON.parse(value) as unknown;
    } catch {
      context.addIssue("The text can’t be read.");
      return z.NEVER;
    }
  })
  .pipe(node)
  .refine((body) => body.type === "doc" && plainText(body).trim() !== "", "The text is required.");
