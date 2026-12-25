import { randomUUID } from "node:crypto";
import { v2 as cloudinary, type UploadApiOptions, type UploadApiResponse } from "cloudinary";
import { ApiError } from "./api";

const resumeFolder = "resumes";
const imageFolder = "images";
/** How long the link to a resume works. */
const linkSeconds = 5 * 60;

function connect() {
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    console.error("Cloudinary is not set up. See .env.example.");
    throw new ApiError(503, "Files can’t be uploaded or opened right now. Please try again later.");
  }
  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true,
  });
  return cloudinary;
}

/** Uploads a file. */
async function upload(content: Buffer, options: UploadApiOptions) {
  const { uploader } = connect();
  const file = await new Promise<UploadApiResponse>((resolve, reject) => {
    uploader
      .upload_stream(options, (error, result) =>
        result ? resolve(result) : reject(new Error(`Cloudinary: ${error?.message}`)),
      )
      .end(content);
  });
  return file;
}

/** Saves a resume as a private file: its address alone does not open it. */
export async function uploadResume(content: Buffer, extension: string) {
  const file = await upload(content, {
    public_id: `${resumeFolder}/${randomUUID()}${extension}`,
    resource_type: "raw",
    type: "private",
  });
  return file.secure_url;
}

/** Saves a picture that anyone may see. Gives its address and its size in pixels. */
export async function uploadImage(content: Buffer) {
  const { secure_url, width, height } = await upload(content, {
    public_id: `${imageFolder}/${randomUUID()}`,
    resource_type: "image",
  });
  return { url: secure_url, width, height };
}

/** The end of the address, which is the name that Cloudinary knows a resume by. */
function resumeId(url: string) {
  const name = new URL(url).pathname.split("/").pop();
  return `${resumeFolder}/${name}`;
}

/** A link that opens a resume for a few minutes. */
export function resumeLink(url: string) {
  return connect().utils.private_download_url(resumeId(url), "", {
    resource_type: "raw",
    type: "private",
    expires_at: Math.floor(Date.now() / 1000) + linkSeconds,
  });
}

export async function deleteResume(url: string) {
  await connect().uploader.destroy(resumeId(url), { resource_type: "raw", type: "private" });
}

/** Deletes a picture that is no longer used. A failure only leaves it lying around. */
export async function deleteImage(url: string) {
  const name = new URL(url).pathname
    .split("/")
    .pop()
    ?.replace(/\.\w+$/, "");
  try {
    await connect().uploader.destroy(`${imageFolder}/${name}`, { invalidate: true });
  } catch (error) {
    console.error("An old picture was not deleted:", error);
  }
}
