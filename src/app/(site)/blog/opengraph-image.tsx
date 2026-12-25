import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

export const alt = "The Oakframe Labs blog";
export const size = shareImageSize;
export const contentType = shareImageType;

export default function Image() {
  return createShareImage("Notes on building software");
}
