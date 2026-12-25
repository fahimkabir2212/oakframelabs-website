import { ExternalLinkIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamLabels } from "@/features/careers/data/roles";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DataTable, Pages, RowLink, type Column } from "@/features/admin/components/data-table";
import { LocalTime } from "@/features/admin/components/local-time";
import { PageTitle } from "@/features/admin/components/page-title";
import { RowMenu } from "@/features/admin/components/row-menu";
import { StatusBadge } from "@/features/admin/components/status-badge";
import { TableToolbar } from "@/features/admin/components/table-toolbar";
import {
  contentKinds,
  isContentKind,
  jobStatusLabels,
  postLabels,
  shownLabels,
  statusTone,
} from "@/features/admin/data/kinds";
import { listJobs, listPosts, listProducts, listProjects } from "@/features/admin/server/content";
import { readView, type TableView } from "@/features/admin/table-view";
import { Button } from "@/shared/ui/button";
import type { ContentKind } from "@/shared/server/content-cache";

type Props = PageProps<"/admin/content/[kind]">;

const sorts = ["title", "status", "position", "updatedAt"] as const;

type Row = {
  id: string;
  title: string;
  about: string;
  status: string;
  /** Posts have none: the newest is first. */
  position?: number;
  updatedAt: Date;
  /** Only jobs have them. */
  applications?: number;
  /** Its own page, if it has one that isn't the whole list. */
  page?: { label: string; href: string };
};

const labelsOf = (kind: ContentKind): Record<string, string> =>
  kind === "jobs" ? jobStatusLabels : kind === "posts" ? postLabels : shownLabels;

async function listRows(kind: ContentKind): Promise<Row[]> {
  if (kind === "jobs")
    return (await listJobs()).map(({ team, _count, ...job }) => ({
      ...job,
      about: teamLabels[team],
      applications: _count.applications,
    }));
  if (kind === "posts")
    return (await listPosts()).map(({ id, slug, title, topic, published, updatedAt }) => ({
      id,
      title,
      about: topic,
      status: published ? "PUBLISHED" : "DRAFT",
      updatedAt,
      page: published
        ? { label: "See on the site", href: `/blog/${slug}` }
        : { label: "Preview", href: `/admin/preview/${id}` },
    }));
  const rows =
    kind === "projects"
      ? (await listProjects()).map((project) => ({ ...project, about: project.category }))
      : (await listProducts()).map((product) => ({
          ...product,
          title: product.name,
          about: product.summary,
        }));
  return rows.map((row) => ({ ...row, status: row.published ? "PUBLISHED" : "HIDDEN" }));
}

/** These lists are short, so all of them are read and searched here. */
function search(rows: Row[], { q, status, sort, descending }: TableView<(typeof sorts)[number]>) {
  const found = rows.filter(
    (row) =>
      (!status || row.status === status) &&
      `${row.title}\n${row.about}`.toLowerCase().includes(q.toLowerCase()),
  );
  const compare = (a: Row, b: Row) =>
    typeof a[sort] === "string"
      ? a[sort].localeCompare(String(b[sort]))
      : Number(a[sort]) - Number(b[sort]);
  return found.sort((a, b) => (descending ? compare(b, a) : compare(a, b)));
}

function getColumns(kind: ContentKind): Column<Row>[] {
  const { one, page } = contentKinds[kind];
  const labels = labelsOf(kind);
  const editor = (id: string) => `/admin/content/${kind}/${id}`;
  const applications: Column<Row> = {
    title: "Applications",
    className: "tabular-nums max-md:hidden",
    cell: (row) => row.applications,
  };

  const order: Column<Row> = {
    title: "Order",
    sort: "position",
    className: "tabular-nums max-md:hidden",
    cell: ({ position }) => position,
  };

  return [
    {
      title: kind === "products" ? "Name" : "Title",
      sort: "title",
      cell: ({ id, title, about }) => <RowLink href={editor(id)} title={title} text={about} />,
    },
    {
      title: "Status",
      sort: "status",
      cell: ({ status }) => <StatusBadge label={labels[status]} tone={statusTone(status)} />,
    },
    ...(kind === "jobs" ? [applications] : []),
    ...(kind === "posts" ? [] : [order]),
    {
      title: "Changed",
      sort: "updatedAt",
      className: "max-lg:hidden",
      cell: ({ updatedAt }) => (
        <span className="text-muted-foreground">
          <LocalTime iso={updatedAt.toISOString()} />
        </span>
      ),
    },
    {
      title: "Actions",
      hideTitle: true,
      className: "w-0 text-right",
      cell: ({ id, title, page: own = { label: "See on the site", href: page } }) => (
        <RowMenu
          name={title}
          links={[
            { label: "Edit", href: editor(id) },
            { ...own, outside: true },
          ]}
          removal={{
            label: "Delete",
            endpoint: `/api/admin/content/${kind}/${id}`,
            what: `the ${one} “${title}”`,
          }}
        />
      ),
    },
  ];
}

async function Content({ params, searchParams }: Props) {
  const { kind } = await params;
  if (!isContentKind(kind)) notFound();
  const { title, one, page } = contentKinds[kind];
  const statuses = labelsOf(kind);
  const view = readView(`/admin/content/${kind}`, await searchParams, {
    statuses,
    sorts,
    defaultSort: kind === "posts" ? "-updatedAt" : "position",
  });
  const rows = search(await listRows(kind), view);

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={title}>
        <Button variant="outline" asChild>
          <a href={page} target="_blank">
            <ExternalLinkIcon />
            See on the site
          </a>
        </Button>
        <Button asChild>
          <Link href={`/admin/content/${kind}/new`}>
            <PlusIcon />
            Add {one}
          </Link>
        </Button>
      </PageTitle>
      <TableToolbar
        key={kind}
        view={view}
        statuses={statuses}
        placeholder={`Search ${title.toLowerCase()}`}
      />
      <DataTable
        label={title}
        columns={getColumns(kind)}
        rows={rows}
        empty={`There is no ${one} yet.`}
        view={view}
      />
      <Pages view={view} page={1} pages={1} total={rows.length} />
    </div>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Content {...props} />
    </AdminGate>
  );
}
