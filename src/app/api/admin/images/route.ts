import sharp from "sharp";
import { z } from "zod";
import { adminRoute } from "@/features/admin/server/admin";
import { maxPictureBytes, pictureProblem } from "@/shared/config/picture-shapes";
import { ApiError, readInput } from "@/shared/server/api";
import { uploadImage } from "@/shared/server/files";

const schema = z.object({
  /** What the picture is for, which decides its size. */
  use: z.enum(["posts", "projects", "products", "text"]),
  image: z
    .file({ error: "Choose a picture." })
    .min(1, "Choose a picture.")
    .max(maxPictureBytes, "The picture is too large. The limit is 4 MB."),
});

/** Looks at the first bytes, because the name of a file can say anything. */
function isPicture(content: Buffer) {
  const start = content.toString("latin1", 0, 12);
  return (
    start.startsWith("\xff\xd8\xff") ||
    start.startsWith("\x89PNG") ||
    /^RIFF[\s\S]{4}WEBP/.test(start)
  );
}

/** Uploads a picture for the site, and gives its address and size. */
export const POST = adminRoute(async (request) => {
  const { use, image } = await readInput(request, schema, maxPictureBytes + 10 * 1024);
  const content = Buffer.from(await image.arrayBuffer());
  if (!isPicture(content))
    throw new ApiError(422, "The picture has to be a JPG, PNG or WebP file.");
  const size = await sharp(content)
    .metadata()
    .catch(() => null);
  if (!size) throw new ApiError(422, "This file can’t be opened as a picture.");
  // As people see it: photos can be stored on their side
  const problem = pictureProblem(use, size.autoOrient.width, size.autoOrient.height);
  if (problem) throw new ApiError(422, problem, undefined, "image");
  return Response.json(await uploadImage(content), { status: 201 });
});
