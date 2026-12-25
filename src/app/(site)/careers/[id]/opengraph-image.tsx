import { notFound } from "next/navigation";
import { findRole, getRoleParams } from "@/features/careers";
import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

export const alt = "Open role at Oakframe Labs";
export const size = shareImageSize;
export const contentType = shareImageType;

export const generateStaticParams = getRoleParams;

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const role = await findRole((await params).id);
  if (!role) notFound();

  return createShareImage(role.title);
}
