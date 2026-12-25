import { entryKinds, entryStatuses, statusTone, type EntryKind } from "../data/kinds";
import type { EntryRow } from "../server/entries";
import type { TableView } from "../table-view";
import { DataTable, RowLink, type Column } from "./data-table";
import { LocalTime } from "./local-time";
import { RowMenu } from "./row-menu";
import { StatusBadge } from "./status-badge";

type Entry = EntryRow & { kind: EntryKind };

type EntryTableProps = {
  label: string;
  entries: Entry[];
  empty: string;
  /** The title over what each entry is about. Without one it says what kind each is. */
  about?: string;
  view?: TableView;
};

const page = ({ kind, id }: Entry) => `/admin/entries/${kind}/${id}`;

export function EntryTable({ label, entries, empty, about, view }: EntryTableProps) {
  const columns: Column<Entry>[] = [
    {
      title: "Name",
      sort: "name",
      cell: (entry) => <RowLink href={page(entry)} title={entry.name} text={entry.email} />,
    },
    {
      title: about ?? "About",
      sort: "about",
      className: "max-md:hidden",
      cell: (entry) => (
        <div className="max-w-64">
          <span className="block truncate">{entry.about}</span>
          {!about && (
            <span className="block truncate text-muted-foreground">
              {entryKinds[entry.kind].one}
            </span>
          )}
        </div>
      ),
    },
    {
      title: "Status",
      sort: "status",
      cell: ({ kind, status }) => (
        <StatusBadge label={entryStatuses[kind][status]} tone={statusTone(status)} />
      ),
    },
    {
      title: "Received",
      sort: "createdAt",
      className: "max-lg:hidden",
      cell: ({ createdAt }) => (
        <span className="text-muted-foreground">
          <LocalTime iso={createdAt.toISOString()} />
        </span>
      ),
    },
    {
      title: "Actions",
      hideTitle: true,
      className: "w-0 text-right",
      cell: (entry) => (
        <RowMenu
          name={entry.name}
          links={[
            { label: "Open", href: page(entry) },
            {
              label: "Reply by email",
              href: `mailto:${encodeURIComponent(entry.email)}`,
              outside: true,
            },
          ]}
          removal={{
            label: "Delete",
            endpoint: `/api/admin/entries/${entry.kind}/${entry.id}`,
            what: `the ${entryKinds[entry.kind].one.toLowerCase()} from ${entry.name}`,
          }}
        />
      ),
    },
  ];

  return <DataTable label={label} columns={columns} rows={entries} empty={empty} view={view} />;
}
