import { notFound } from "next/navigation";
import { findRole, roles } from "@/features/careers";
import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

export const alt = "Open role at Oakframe Labs";
export const size = shareImageSize;
export const contentType = shareImageType;

export function generateStaticParams() {
  return roles.map(({ id }) => ({ id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const role = findRole((await params).id);
  if (!role) notFound();

  return createShareImage(role.title);
}
