import Link from "next/link";
import { entryKinds, entryStatuses, type EntryKind } from "../data/kinds";
import type { EntryRow } from "../server/entries";
import { Badge } from "./badge";
import { LocalTime } from "./local-time";

type EntryListProps = {
  entries: (EntryRow & { kind: EntryKind })[];
  empty: string;
  /** Tells what each entry is, where a list has several kinds. */
  showKind?: boolean;
};

export function EntryList({ entries, empty, showKind = false }: EntryListProps) {
  if (entries.length === 0) return <p className="border border-line-card bg-card p-6 text-quiet">{empty}</p>;

  return (
    <ul className="border border-line-card bg-card">
      {entries.map(({ id, kind, name, email, about, status, createdAt }) => (
        <li key={id} className="border-b border-line-card last:border-0">
          <Link
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-1 px-5 py-3.5 text-sm hover:bg-white lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_100px_150px]"
            href={`/admin/entries/${kind}/${id}`}
          >
            <span className="min-w-0">
              <span className="block truncate text-md font-medium">{name}</span>
              <span className="block truncate text-quiet">{email}</span>
            </span>
            <span className="truncate text-quiet max-lg:col-start-1 max-lg:row-start-2">
              {showKind && `${entryKinds[kind].title}: `}
              {about}
            </span>
            <span className="max-lg:col-start-2 max-lg:row-start-1 max-lg:text-right">
              <Badge label={entryStatuses[kind][status]} strong={status === "NEW"} />
            </span>
            <span className="text-right text-xs text-quiet max-lg:col-start-2 max-lg:row-start-2">
              <LocalTime iso={createdAt.toISOString()} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
