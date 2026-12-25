import { getCurrentUser } from "@/features/auth/server/session";
import { entryKinds, type EntryKind } from "../data/kinds";
import { getAdminDb } from "./admin";
import { listEntries } from "./entries";

const kinds = Object.keys(entryKinds) as EntryKind[];
const day = 24 * 60 * 60 * 1000;

async function countNew() {
  const db = await getAdminDb();
  const where = { status: "NEW" } as const;
  const [messages, demos, applications] = await Promise.all([
    db.contactMessage.count({ where }),
    db.demoRequest.count({ where }),
    db.application.count({ where }),
  ]);
  return { messages, demos, applications };
}

/** For what is around every page: who is signed in, and how much is new. */
export async function getPanel() {
  const user = await getCurrentUser();
  if (user?.role !== "ADMIN") return null;
  return { user: { name: user.name, email: user.email }, unread: await countNew() };
}

/** How many entries came in during one hour. */
export type HourCount = { kind: EntryKind; hour: Date; count: number };

/**
 * What came in during the last 90 days, without spam. By the hour, because only the
 * browser knows where the days of the admin start.
 */
async function countByHour(): Promise<HourCount[]> {
  const db = await getAdminDb();
  const rows = await db.$queryRaw<{ kind: EntryKind; hour: number; count: number }[]>`
    SELECT kind, extract(epoch FROM date_trunc('hour', "createdAt"))::float8 AS hour, count(*)::int AS count
    FROM (
      SELECT 'messages' AS kind, "createdAt" FROM "ContactMessage" WHERE status <> 'SPAM'
      UNION ALL
      SELECT 'demos', "createdAt" FROM "DemoRequest" WHERE status <> 'SPAM'
      UNION ALL
      SELECT 'applications', "createdAt" FROM "Application" WHERE status <> 'SPAM'
    ) AS entries
    WHERE "createdAt" >= (now() AT TIME ZONE 'utc') - interval '91 days'
    GROUP BY 1, 2
  `;
  return rows.map(({ kind, hour, count }) => ({ kind, hour: new Date(hour * 1000), count }));
}

/** Everything on the first page of the panel. */
export async function getDashboard() {
  const db = await getAdminDb();
  const [unread, hours, openJobs, projects, products, ...latest] = await Promise.all([
    countNew(),
    countByHour(),
    db.job.count({ where: { status: "OPEN" } }),
    db.project.count({ where: { published: true } }),
    db.product.count({ where: { published: true } }),
    ...kinds.map(async (kind) => {
      const search = { q: "", sort: "createdAt", descending: true, page: 1 } as const;
      const { rows } = await listEntries(kind, search, 6);
      return rows.map((entry) => ({ ...entry, kind }));
    }),
  ]);

  const now = Date.now();
  /** How many of a kind came in between so many days ago. */
  const between = (kind: EntryKind, from: number, to: number) =>
    hours
      .filter((entry) => entry.kind === kind)
      .filter(({ hour }) => hour.getTime() > now - from * day && hour.getTime() <= now - to * day)
      .reduce((sum, { count }) => sum + count, 0);

  return {
    incoming: kinds.map((kind) => ({
      kind,
      unread: unread[kind],
      recent: between(kind, 30, 0),
      before: between(kind, 60, 30),
    })),
    shown: { openJobs, projects, products },
    hours,
    latest: latest
      .flat()
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 6),
  };
}
