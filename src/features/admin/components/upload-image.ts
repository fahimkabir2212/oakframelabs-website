import { maxPictureBytes, pictureProblem, type PictureUse } from "@/shared/config/picture-shapes";
import { callApi } from "../call-api";

export const imageTypes = ".jpg,.jpeg,.png,.webp";

/** What is wrong with a picture, before it is sent. The server checks the same. */
async function findProblem(file: File, use: PictureUse) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    return "The picture has to be a JPG, PNG or WebP file.";
  if (file.size > maxPictureBytes) return "The picture is too large. The limit is 4 MB.";
  try {
    const picture = await createImageBitmap(file);
    const { width, height } = picture;
    picture.close();
    return pictureProblem(use, width, height);
  } catch {
    return "This file can’t be opened as a picture.";
  }
}

/** Uploads a picture and gives its address and size, or what went wrong. */
export async function uploadImage(file: File, use: PictureUse) {
  const problem = await findProblem(file, use);
  if (problem) return { error: problem };
  const body = new FormData();
  body.set("use", use);
  body.set("image", file);
  const { url, width, height, error } = await callApi("/api/admin/images", "POST", body);
  return { url, width, height, error };
}
