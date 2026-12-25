import { cacheLife, cacheTag } from "next/cache";
import { hasDatabase } from "@/shared/server/content-cache";
import { getDb } from "@/shared/server/db";
import { jobFields, sampleJobs, toRole, type Role } from "../data/roles";

/** The open roles, in order. */
export async function getRoles(): Promise<Role[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("jobs");
  if (!hasDatabase()) return sampleJobs.map(toRole);
  const jobs = await getDb().job.findMany({
    where: { status: "OPEN" },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: jobFields,
  });
  return jobs.map(toRole);
}

/**
 * One open role, or null. Asks for just this one: the first visit to the page of a new job
 * can still get the list from before it was added.
 */
export async function findRole(slug: string): Promise<Role | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("jobs");
  if (!hasDatabase()) return sampleJobs.map(toRole).find((role) => role.slug === slug) ?? null;
  const job = await getDb().job.findUnique({ where: { slug, status: "OPEN" }, select: jobFields });
  return job && toRole(job);
}

/** For generateStaticParams, which needs at least one page: without roles, one that is not found. */
export async function getRoleParams() {
  const roles = await getRoles();
  return roles.length ? roles.map(({ slug }) => ({ id: slug })) : [{ id: "no-open-roles" }];
}
