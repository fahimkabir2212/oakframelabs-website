import { ExternalLinkIcon } from "lucide-react";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { JobFields } from "@/features/admin/components/job-fields";
import { PageTitle } from "@/features/admin/components/page-title";
import { PostFields } from "@/features/admin/components/post-fields";
import { ProductFields } from "@/features/admin/components/product-fields";
import { ProjectFields } from "@/features/admin/components/project-fields";
import { contentKinds, isContentKind } from "@/features/admin/data/kinds";
import {
  getJob,
  getPost,
  getProduct,
  getProject,
  listTopics,
} from "@/features/admin/server/content";
import { getCurrentUser } from "@/features/auth/server/session";
import type { Post } from "@/generated/prisma/client";
import { Button } from "@/shared/ui/button";
import type { ContentKind } from "@/shared/server/content-cache";

type Props = PageProps<"/admin/content/[kind]/[id]">;

/** The fields and the name of what is edited, or empty fields for something new. */
async function getForm(
  kind: ContentKind,
  id: string | null,
): Promise<{ title?: string; fields: ReactNode; post?: Post | null }> {
  if (kind === "projects") {
    const project = id ? await getProject(id) : null;
    return { title: project?.title, fields: <ProjectFields project={project} /> };
  }
  if (kind === "products") {
    const product = id ? await getProduct(id) : null;
    return { title: product?.name, fields: <ProductFields product={product} /> };
  }
  if (kind === "posts") {
    const [post, topics, user] = await Promise.all([
      id ? getPost(id) : null,
      listTopics(),
      getCurrentUser(),
    ]);
    const fields = <PostFields post={post} topics={topics} writer={user?.name} />;
    return { title: post?.title, fields, post };
  }
  const job = id ? await getJob(id) : null;
  return { title: job?.title, fields: <JobFields job={job} /> };
}

/** Changes a project, a product, a job or a post. The id "new" adds one. */
async function Editor({ params }: Props) {
  const { kind, id: idOrNew } = await params;
  if (!isContentKind(kind)) notFound();
  const id = idOrNew === "new" ? null : idOrNew;
  const { title, fields, post } = await getForm(kind, id);
  if (id && title === undefined) notFound();

  const list = `/admin/content/${kind}`;
  const endpoint = `/api/admin/content/${kind}${id ? `/${id}` : ""}`;
  const { one } = contentKinds[kind];

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title={title ?? `New ${one}`}>
        {post && (
          <Button variant="outline" asChild>
            <a
              href={post.published ? `/blog/${post.slug}` : `/admin/preview/${post.id}`}
              target="_blank"
            >
              <ExternalLinkIcon />
              {post.published ? "See on the site" : "Preview"}
            </a>
          </Button>
        )}
        {id && (
          <DeleteButton label="Delete" endpoint={endpoint} what={`this ${one}`} after={list} />
        )}
      </PageTitle>
      <AdminForm
        label={title ?? `New ${one}`}
        endpoint={endpoint}
        method={id ? "PUT" : "POST"}
        after={kind === "posts" ? undefined : list}
        stayUnder={kind === "posts" ? list : undefined}
      >
        {fields}
      </AdminForm>
    </div>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Editor {...props} />
    </AdminGate>
  );
}
