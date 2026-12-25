import { notFound } from "next/navigation";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { Pages } from "@/features/admin/components/data-table";
import { EntryTable } from "@/features/admin/components/entry-table";
import { PageTitle } from "@/features/admin/components/page-title";
import { TableToolbar } from "@/features/admin/components/table-toolbar";
import { entryKinds, entryStatuses, isEntryKind } from "@/features/admin/data/kinds";
import { entrySorts, listEntries } from "@/features/admin/server/entries";
import { readView } from "@/features/admin/table-view";

type Props = PageProps<"/admin/entries/[kind]">;

async function Entries({ params, searchParams }: Props) {
  const { kind } = await params;
  if (!isEntryKind(kind)) notFound();
  const { title, about, empty } = entryKinds[kind];
  const statuses = entryStatuses[kind];
  const view = readView(`/admin/entries/${kind}`, await searchParams, {
    statuses,
    sorts: entrySorts,
    defaultSort: "-createdAt",
  });
  const { rows, ...counts } = await listEntries(kind, view);

  return (
    <div className="flex flex-col gap-4">
      <PageTitle title={title} />
      <TableToolbar
        key={kind}
        view={view}
        statuses={statuses}
        placeholder={`Search name, email or ${about.toLowerCase()}`}
      />
      <EntryTable
        label={title}
        entries={rows.map((entry) => ({ ...entry, kind }))}
        about={about}
        empty={empty}
        view={view}
      />
      <Pages view={view} {...counts} />
    </div>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Entries {...props} />
    </AdminGate>
  );
}
