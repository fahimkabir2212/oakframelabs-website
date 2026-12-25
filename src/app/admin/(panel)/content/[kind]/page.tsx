import Link from "next/link";
import { notFound } from "next/navigation";
import { teamLabels } from "@/features/careers/data/roles";
import { actionClass } from "@/features/admin/components/action-button";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { Badge } from "@/features/admin/components/badge";
import { contentKinds, isContentKind, jobStatusLabels } from "@/features/admin/data/kinds";
import { listJobs, listProducts, listProjects } from "@/features/admin/server/content";
import type { ContentKind } from "@/shared/server/content-cache";

type Props = PageProps<"/admin/content/[kind]">;

type Row = { id: string; title: string; about: string; status: string; onSite: boolean };

async function listRows(kind: ContentKind): Promise<Row[]> {
  if (kind === "jobs")
    return (await listJobs()).map(({ id, title, team, status, _count: { applications } }) => ({
      id,
      title,
      about: `${teamLabels[team]}, ${applications} ${applications === 1 ? "application" : "applications"}`,
      status: jobStatusLabels[status],
      onSite: status === "OPEN",
    }));
  const rows =
    kind === "projects"
      ? (await listProjects()).map((project) => ({ ...project, about: project.category }))
      : (await listProducts()).map(({ name, summary, ...product }) => ({
          ...product,
          title: name,
          about: summary,
        }));
  return rows.map(({ id, title, about, published }) => ({
    id,
    title,
    about,
    status: published ? "On the site" : "Hidden",
    onSite: published,
  }));
}

async function Content({ params }: Props) {
  const { kind } = await params;
  if (!isContentKind(kind)) notFound();
  const { title, one, page } = contentKinds[kind];
  const rows = await listRows(kind);

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-h2">{title}</h1>
        <div className="flex gap-3">
          <a className={actionClass("quiet")} href={page} target="_blank">
            See on the site
          </a>
          <Link className={actionClass()} href={`/admin/content/${kind}/new`}>
            Add {one}
          </Link>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className="border border-line-card bg-card p-6 text-quiet">There is no {one} yet.</p>
      ) : (
        <ul className="border border-line-card bg-card">
          {rows.map(({ id, title, about, status, onSite }) => (
            <li key={id} className="border-b border-line-card last:border-0">
              <Link
                className="flex items-center justify-between gap-6 px-5 py-3.5 hover:bg-white"
                href={`/admin/content/${kind}/${id}`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-md font-medium">{title}</span>
                  <span className="block truncate text-sm text-quiet">{about}</span>
                </span>
                <Badge label={status} strong={onSite} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Content {...props} />
    </AdminGate>
  );
}
