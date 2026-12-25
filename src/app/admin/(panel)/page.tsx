import { AdminGate } from "@/features/admin/components/admin-gate";
import { EntryTable } from "@/features/admin/components/entry-table";
import { IncomingChart } from "@/features/admin/components/incoming-chart";
import { PageTitle } from "@/features/admin/components/page-title";
import { StatCard } from "@/features/admin/components/stat-card";
import { entryKinds } from "@/features/admin/data/kinds";
import { getDashboard } from "@/features/admin/server/dashboard";

const count = (number: number, one: string) => `${number} ${one}${number === 1 ? "" : "s"}`;

async function Dashboard() {
  const { incoming, shown, hours, latest } = await getDashboard();

  return (
    <div className="flex flex-col gap-6">
      <PageTitle title="Dashboard" text="What came in, and what is on the site." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {incoming.map(({ kind, unread, recent, before }) => (
          <StatCard
            key={kind}
            title={`New ${entryKinds[kind].title.toLowerCase()}`}
            value={unread}
            text={`${recent} in the last 30 days`}
            change={recent - before}
            href={`/admin/entries/${kind}?status=NEW`}
          />
        ))}
        <StatCard
          title="Open jobs"
          value={shown.openJobs}
          text={`With ${count(shown.projects, "project")}, ${count(shown.products, "product")}`}
          href="/admin/content/jobs?status=OPEN"
        />
      </div>
      <IncomingChart
        hours={hours.map(({ hour, ...entry }) => ({ ...entry, hour: hour.toISOString() }))}
      />
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Latest</h2>
        <EntryTable label="Latest entries" entries={latest} empty="Nothing has come in yet." />
      </section>
    </div>
  );
}

export default function Page() {
  return (
    <AdminGate>
      <Dashboard />
    </AdminGate>
  );
}
