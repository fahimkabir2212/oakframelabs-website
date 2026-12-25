import { notFound } from "next/navigation";
import { findPost, getPostParams } from "@/features/blog";
import { createShareImage, shareImageSize, shareImageType } from "@/shared/seo/share-image";

export const alt = "Post on the Oakframe Labs blog";
export const size = shareImageSize;
export const contentType = shareImageType;

export const generateStaticParams = getPostParams;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await findPost((await params).slug);
  if (!post) notFound();

  return createShareImage(post.title);
}
