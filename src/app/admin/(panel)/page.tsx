import Link from "next/link";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { EntryList } from "@/features/admin/components/entry-list";
import { entryKinds, type EntryKind } from "@/features/admin/data/kinds";
import { getOverview } from "@/features/admin/server/entries";

async function Overview() {
  const { unread, latest } = await getOverview();

  return (
    <>
      <ul className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {(Object.keys(entryKinds) as EntryKind[]).map((kind) => (
          <li key={kind}>
            <Link
              className="block border border-line-card bg-card p-5 hover:bg-white"
              href={`/admin/entries/${kind}?status=NEW`}
            >
              <span className="block text-h1 font-medium">{unread[kind]}</span>
              <span className="text-md text-quiet">New {entryKinds[kind].title.toLowerCase()}</span>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-4 text-title">Latest</h2>
      <EntryList entries={latest} empty="Nothing has come in yet." showKind />
    </>
  );
}

export default function Page() {
  return (
    <>
      <h1 className="mb-8 text-h2">Overview</h1>
      <AdminGate>
        <Overview />
      </AdminGate>
    </>
  );
}
