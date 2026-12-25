import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { RestoreSignIn } from "@/features/admin/components/restore-sign-in";
import { getPost } from "@/features/admin/server/content";
import { getCurrentUser } from "@/features/auth/server/session";
import { PostArticle, PostHero, getRelatedPosts, toPost } from "@/features/blog";

export const metadata: Metadata = { title: "Preview", robots: { index: false, follow: false } };

const blank = <div className="min-h-svh" />;

async function Preview({ params }: PageProps<"/admin/preview/[id]">) {
  if ((await getCurrentUser())?.role !== "ADMIN") return <RestoreSignIn placeholder={blank} />;
  const row = await getPost((await params).id);
  if (!row) notFound();
  const post = toPost(row);

  return (
    <>
      <PostHero post={post} />
      <PostArticle post={post} related={await getRelatedPosts(post)} />
      <p className="fixed bottom-4 left-4 z-10 bg-blue px-4 py-2 text-sm font-medium text-white">
        Preview of the last saved version. Only admins can see this page.
      </p>
    </>
  );
}

/**
 * A post as the blog will show it, before it is published. It is under /admin for its
 * protection, but here in the website for its looks.
 */
export default function Page(props: PageProps<"/admin/preview/[id]">) {
  return (
    <Suspense fallback={blank}>
      <Preview {...props} />
    </Suspense>
  );
}
