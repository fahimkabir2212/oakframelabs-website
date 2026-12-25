import { notFound } from "next/navigation";
import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { JobFields } from "@/features/admin/components/job-fields";
import { PageTitle } from "@/features/admin/components/page-title";
import { ProductFields } from "@/features/admin/components/product-fields";
import { ProjectFields } from "@/features/admin/components/project-fields";
import { contentKinds, isContentKind } from "@/features/admin/data/kinds";
import { getJob, getProduct, getProject } from "@/features/admin/server/content";
import type { ContentKind } from "@/shared/server/content-cache";

type Props = PageProps<"/admin/content/[kind]/[id]">;

/** The fields and the name of what is edited, or empty fields for something new. */
async function getForm(kind: ContentKind, id: string | null) {
  if (kind === "projects") {
    const project = id ? await getProject(id) : null;
    return { title: project?.title, fields: <ProjectFields project={project} /> };
  }
  if (kind === "products") {
    const product = id ? await getProduct(id) : null;
    return { title: product?.name, fields: <ProductFields product={product} /> };
  }
  const job = id ? await getJob(id) : null;
  return { title: job?.title, fields: <JobFields job={job} /> };
}

/** Changes a project, a product or a job. The id "new" adds one. */
async function Editor({ params }: Props) {
  const { kind, id: idOrNew } = await params;
  if (!isContentKind(kind)) notFound();
  const id = idOrNew === "new" ? null : idOrNew;
  const { title, fields } = await getForm(kind, id);
  if (id && title === undefined) notFound();

  const list = `/admin/content/${kind}`;
  const endpoint = `/api/admin/content/${kind}${id ? `/${id}` : ""}`;
  const { one } = contentKinds[kind];

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title={title ?? `New ${one}`}>
        {id && (
          <DeleteButton label="Delete" endpoint={endpoint} what={`this ${one}`} after={list} />
        )}
      </PageTitle>
      <AdminForm
        label={title ?? `New ${one}`}
        endpoint={endpoint}
        method={id ? "PUT" : "POST"}
        after={list}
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
