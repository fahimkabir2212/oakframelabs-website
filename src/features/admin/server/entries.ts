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

/** What a table of entries can be sorted by. */
export const entrySorts = ["name", "about", "status", "createdAt"] as const;
export type EntrySearch = {
  q: string;
  status?: string;
  sort: (typeof entrySorts)[number];
  descending: boolean;
  page: number;
};

/**
 * One page of entries, and how many there are in all. A status that doesn't exist counts
 * as none, and a page after the last one as the last.
 */
export async function listEntries(
  kind: EntryKind,
  { q, status, sort, descending, page }: EntrySearch,
  take = pageSize,
) {
  const db = await getAdminDb();
  const has = { contains: q, mode: "insensitive" } as const;
  const by = descending ? ("desc" as const) : ("asc" as const);
  const onPage = (total: number) => {
    const pages = Math.max(Math.ceil(total / take), 1);
    const current = Math.min(page, pages);
    return { take, skip: (current - 1) * take, total, pages, page: current };
  };
  // The newest first where the rest is the same
  const then = { createdAt: "desc" } as const;
  const request = z.enum(RequestStatus).optional().catch(undefined).parse(status);

  if (kind === "messages") {
    const where = { status: request, OR: [{ name: has }, { email: has }, { topic: has }] };
    const { take, skip, ...counts } = onPage(await db.contactMessage.count({ where }));
    const orderBy = [sort === "about" ? { topic: by } : { [sort]: by }, then];
    const select = { ...row, topic: true };
    const found = await db.contactMessage.findMany({ where, take, skip, orderBy, select });
    return {
      ...counts,
      rows: found.map(({ topic, ...rest }): EntryRow => ({ ...rest, about: topic })),
    };
  }
  if (kind === "demos") {
    const where = { status: request, OR: [{ name: has }, { email: has }, { productName: has }] };
    const { take, skip, ...counts } = onPage(await db.demoRequest.count({ where }));
    const orderBy = [sort === "about" ? { productName: by } : { [sort]: by }, then];
    const select = { ...row, productName: true };
    const found = await db.demoRequest.findMany({ where, take, skip, orderBy, select });
    return {
      ...counts,
      rows: found.map(({ productName, ...rest }): EntryRow => ({ ...rest, about: productName })),
    };
  }
  const where = {
    status: z.enum(ApplicationStatus).optional().catch(undefined).parse(status),
    OR: [{ name: has }, { email: has }, { jobTitle: has }],
  };
  const { take: size, skip, ...counts } = onPage(await db.application.count({ where }));
  const orderBy = [sort === "about" ? { jobTitle: by } : { [sort]: by }, then];
  const select = { ...row, jobTitle: true };
  const found = await db.application.findMany({ where, take: size, skip, orderBy, select });
  return {
    ...counts,
    rows: found.map(({ jobTitle, ...rest }): EntryRow => ({ ...rest, about: jobTitle })),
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
