import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

const heading = "Software we have designed and built";

export const alt = `${heading} | Oakframe Labs`;
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return createShareImage(heading);
}
