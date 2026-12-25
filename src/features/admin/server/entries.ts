import { z } from "zod";
import { ApplicationStatus, RequestStatus } from "@/generated/prisma/enums";
import { deleteResume, resumeLink } from "@/shared/server/files";
import type { EntryKind } from "../data/kinds";
import { getAdminDb, notFoundError } from "./admin";

const pageSize = 20;

/** One line in a list of entries. */
export type EntryRow = {
  id: string;
  name: string;
  email: string;
  /** The topic, the product or the role. */
  about: string;
  status: string;
  createdAt: Date;
};

const row = { id: true, name: true, email: true, status: true, createdAt: true } as const;

type Search = { status?: string; take: number; skip?: number };

/** The newest entries first. A status that doesn't exist counts as none. */
async function findRows(kind: EntryKind, { status, take, skip }: Search): Promise<EntryRow[]> {
  const db = await getAdminDb();
  const page = { take, skip, orderBy: { createdAt: "desc" } } as const;
  if (kind === "messages") {
    const where = { status: z.enum(RequestStatus).optional().catch(undefined).parse(status) };
    const rows = await db.contactMessage.findMany({ where, ...page, select: { ...row, topic: true } });
    return rows.map(({ topic, ...rest }) => ({ ...rest, about: topic }));
  }
  if (kind === "demos") {
    const where = { status: z.enum(RequestStatus).optional().catch(undefined).parse(status) };
    const rows = await db.demoRequest.findMany({
      where,
      ...page,
      select: { ...row, productName: true },
    });
    return rows.map(({ productName, ...rest }) => ({ ...rest, about: productName }));
  }
  const where = { status: z.enum(ApplicationStatus).optional().catch(undefined).parse(status) };
  const rows = await db.application.findMany({ where, ...page, select: { ...row, jobTitle: true } });
  return rows.map(({ jobTitle, ...rest }) => ({ ...rest, about: jobTitle }));
}

/** One page of entries. Reads one more than it shows, to know if there is a next page. */
export async function listEntries(kind: EntryKind, status: string | undefined, page: number) {
  const rows = await findRows(kind, { status, take: pageSize + 1, skip: (page - 1) * pageSize });
  return { rows: rows.slice(0, pageSize), hasMore: rows.length > pageSize };
}

/** For the first page of the panel: how many are new, and what came in last. */
export async function getOverview() {
  const db = await getAdminDb();
  const where = { status: "NEW" } as const;
  const [messages, demos, applications, ...latest] = await Promise.all([
    db.contactMessage.count({ where }),
    db.demoRequest.count({ where }),
    db.application.count({ where }),
    ...(["messages", "demos", "applications"] as const).map(async (kind) =>
      (await findRows(kind, { take: 8 })).map((entry) => ({ ...entry, kind })),
    ),
  ]);
  return {
    unread: { messages, demos, applications },
    latest: latest
      .flat()
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 8),
  };
}

export type EntryDetails = EntryRow & {
  notes: string | null;
  /** Everything short that was filled in. */
  facts: { label: string; value: string | null }[];
  question: string;
  text: string;
  hasResume: boolean;
};

export async function getEntry(kind: EntryKind, id: string): Promise<EntryDetails | null> {
  const db = await getAdminDb();
  if (kind === "applications") {
    const entry = await db.application.findUnique({ where: { id } });
    if (!entry) return null;
    return {
      ...entry,
      about: entry.jobTitle,
      facts: [
        { label: "Role", value: entry.jobTitle },
        { label: "Email", value: entry.email },
        { label: "Link to their work", value: entry.link },
      ],
      question: "Why this role?",
      text: entry.motivation,
      hasResume: true,
    };
  }
  const isDemo = kind === "demos";
  const entry = isDemo
    ? await db.demoRequest.findUnique({ where: { id } })
    : await db.contactMessage.findUnique({ where: { id } });
  if (!entry) return null;
  const about = "topic" in entry ? entry.topic : entry.productName;
  return {
    ...entry,
    about,
    facts: [
      { label: isDemo ? "Product" : "Topic", value: about },
      { label: "Email", value: entry.email },
      { label: "Phone number", value: entry.phone },
      { label: "Company", value: entry.company },
    ],
    question: isDemo ? "What would they like to see?" : "What would they like to build?",
    text: entry.message,
    hasResume: false,
  };
}

const notes = z
  .string()
  .trim()
  .max(5000, "The notes are too long.")
  .transform((value) => value || null);
const requestChange = z.object({ status: z.enum(RequestStatus), notes });
const applicationChange = z.object({ status: z.enum(ApplicationStatus), notes });

export async function updateEntry(kind: EntryKind, id: string, body: unknown) {
  const db = await getAdminDb();
  const { count } =
    kind === "applications"
      ? await db.application.updateMany({ where: { id }, data: applicationChange.parse(body) })
      : kind === "demos"
        ? await db.demoRequest.updateMany({ where: { id }, data: requestChange.parse(body) })
        : await db.contactMessage.updateMany({ where: { id }, data: requestChange.parse(body) });
  if (count === 0) throw notFoundError();
}

/** Deletes an entry for good, with its resume. */
export async function deleteEntry(kind: EntryKind, id: string) {
  const db = await getAdminDb();
  if (kind === "messages") await db.contactMessage.deleteMany({ where: { id } });
  else if (kind === "demos") await db.demoRequest.deleteMany({ where: { id } });
  else {
    const entry = await db.application.findUnique({ where: { id } });
    if (!entry) return;
    // First the file: without the entry nobody would know that it is still there
    await deleteResume(entry.resumeUrl);
    await db.application.deleteMany({ where: { id } });
  }
}

export async function getResumeLink(id: string) {
  const db = await getAdminDb();
  const entry = await db.application.findUnique({ where: { id }, select: { resumeUrl: true } });
  if (!entry) throw notFoundError();
  return resumeLink(entry.resumeUrl);
}
