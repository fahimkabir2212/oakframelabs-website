import { z } from "zod";
import { adminRoute } from "@/features/admin/server/admin";
import { ApiError, readInput } from "@/shared/server/api";
import { uploadImage } from "@/shared/server/files";

const maxBytes = 4 * 1024 * 1024;

const schema = z.object({
  image: z
    .file({ error: "Choose a picture." })
    .min(1, "Choose a picture.")
    .max(maxBytes, "The picture is too large. The limit is 4 MB."),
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

/** Uploads a picture for a project or a product, and gives its address. */
export const POST = adminRoute(async (request) => {
  const { image } = await readInput(request, schema, maxBytes + 10 * 1024);
  const content = Buffer.from(await image.arrayBuffer());
  if (!isPicture(content)) throw new ApiError(422, "The picture has to be a JPG, PNG or WebP file.");
  return Response.json({ url: await uploadImage(content) }, { status: 201 });
});
