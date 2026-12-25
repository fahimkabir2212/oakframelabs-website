import { cacheLife, cacheTag } from "next/cache";
import { hasDatabase } from "@/shared/server/content-cache";
import { getDb } from "@/shared/server/db";
import { sampleProjects, type Project } from "../data/projects";

/** The projects on the site, in order. */
export async function getProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");
  if (!hasDatabase()) return sampleProjects;
  return getDb().project.findMany({
    where: { published: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: {
      slug: true,
      category: true,
      title: true,
      summary: true,
      brief: true,
      solution: true,
      picture: true,
      imageUrl: true,
      imageAlt: true,
      featured: true,
    },
  });
}
