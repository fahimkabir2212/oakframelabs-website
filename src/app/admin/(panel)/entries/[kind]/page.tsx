import Link from "next/link";
import { notFound } from "next/navigation";
import { actionClass } from "@/features/admin/components/action-button";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { EntryList } from "@/features/admin/components/entry-list";
import { entryKinds, entryStatuses, isEntryKind } from "@/features/admin/data/kinds";
import { listEntries } from "@/features/admin/server/entries";

type Props = PageProps<"/admin/entries/[kind]">;

async function Entries({ params, searchParams }: Props) {
  const { kind } = await params;
  if (!isEntryKind(kind)) notFound();
  const query = await searchParams;
  const statuses = entryStatuses[kind];
  const status =
    typeof query.status === "string" && Object.hasOwn(statuses, query.status)
      ? query.status
      : undefined;
  const page = Math.min(Math.max(Math.trunc(Number(query.page)) || 1, 1), 10_000);
  const { rows, hasMore } = await listEntries(kind, status, page);

  function address(nextStatus: string | undefined, nextPage = 1) {
    const search = new URLSearchParams();
    if (nextStatus) search.set("status", nextStatus);
    if (nextPage > 1) search.set("page", String(nextPage));
    return `/admin/entries/${kind}${search.size ? `?${search}` : ""}`;
  }

  return (
    <>
      <h1 className="mb-6 text-h2">{entryKinds[kind].title}</h1>
      <nav className="mb-5 flex flex-wrap gap-2" aria-label="Filter by status">
        {[undefined, ...Object.keys(statuses)].map((option) => (
          <Link
            key={option ?? "all"}
            className="rounded-full border border-edge px-3.5 py-1 text-sm font-medium hover:border-ink aria-[current]:border-ink aria-[current]:bg-ink aria-[current]:text-mist"
            href={address(option)}
            aria-current={option === status ? "true" : undefined}
          >
            {option ? statuses[option] : "All"}
          </Link>
        ))}
      </nav>
      <EntryList
        entries={rows.map((entry) => ({ ...entry, kind }))}
        empty={status || page > 1 ? "Nothing here." : entryKinds[kind].empty}
      />
      {(page > 1 || hasMore) && (
        <nav className="mt-5 flex gap-3" aria-label="Pages">
          {page > 1 && (
            <Link className={actionClass("quiet")} href={address(status, page - 1)}>
              Newer
            </Link>
          )}
          {hasMore && (
            <Link className={actionClass("quiet")} href={address(status, page + 1)}>
              Older
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Entries {...props} />
    </AdminGate>
  );
}
