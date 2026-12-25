import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

const heading = "Build software with us";

export const alt = `${heading} | Oakframe Labs`;
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return createShareImage(heading);
}
