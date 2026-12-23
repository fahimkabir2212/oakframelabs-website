import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

const heading = "Software products built by our team";

export const alt = `${heading} | Oakframe Labs`;
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return createShareImage(heading);
}
