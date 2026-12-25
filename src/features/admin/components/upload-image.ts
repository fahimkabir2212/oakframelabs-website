import { callApi } from "../call-api";

export const imageTypes = ".jpg,.jpeg,.png,.webp";

/** Uploads a picture and gives its address and size, or what went wrong. */
export async function uploadImage(file: File) {
  if (file.size > 4 * 1024 * 1024) return { error: "The picture is too large. The limit is 4 MB." };
  const body = new FormData();
  body.set("image", file);
  const { url, width, height, error } = await callApi("/api/admin/images", "POST", body);
  return { url, width, height, error };
}
