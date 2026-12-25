/*
 * Copies the sample content to the tables that are still empty, and makes the first admin:
 * npm run db:seed. What is already there stays as it is.
 */
import { createAdmin } from "@/features/auth/server/create-admin";
import { samplePosts } from "@/features/blog/data/sample-posts";
import { sampleJobs } from "@/features/careers/data/roles";
import { sampleProducts } from "@/features/products/data/products";
import { sampleProjects } from "@/features/work/data/projects";
import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/shared/server/db";
import { requireEnv } from "@/shared/server/env";

const inOrder = <T>(items: T[]) => items.map((item, index) => ({ ...item, position: index + 1 }));

async function seed() {
  const db = getDb();
  if ((await db.project.count()) === 0) {
    const data = inOrder(sampleProjects).map((project) => ({
      ...project,
      published: true,
    }));
    console.log(`Projects added: ${(await db.project.createMany({ data })).count}`);
  }
  if ((await db.product.count()) === 0) {
    const data = inOrder(sampleProducts).map((product) => ({
      ...product,
      published: true,
    }));
    console.log(`Products added: ${(await db.product.createMany({ data })).count}`);
  }
  if ((await db.job.count()) === 0) {
    const data = inOrder(sampleJobs).map((job) => ({
      ...job,
      status: "OPEN" as const,
    }));
    console.log(`Jobs added: ${(await db.job.createMany({ data })).count}`);
  }
  if ((await db.post.count()) === 0) {
    // On the live site a sample would end up in search results, so there it starts as a draft
    const { hostname } = new URL(requireEnv("DATABASE_URL"));
    const published = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
    const data = samplePosts.map((post, index) => ({
      ...post,
      body: post.body as Prisma.InputJsonObject,
      published,
      publishedAt: published ? new Date(Date.now() - index * 60_000) : null,
    }));
    const { count } = await db.post.createMany({ data });
    console.log(`Posts added${published ? "" : " as drafts"}: ${count}`);
  }
  console.log("The sample content is in place");
  await seedAdmin();
}

/** From the settings, so that no password is in the code. */
async function seedAdmin() {
  if (await getDb().user.findFirst({ where: { role: "ADMIN" } })) {
    console.log("There is an admin already");
    return;
  }
  const { ADMIN_NAME = "", ADMIN_EMAIL = "", ADMIN_PASSWORD = "" } = process.env;
  if (!ADMIN_EMAIL && !ADMIN_PASSWORD) {
    console.log(
      "No admin yet: fill in ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD, and run this again",
    );
    return;
  }
  const admin = {
    name: ADMIN_NAME,
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  };
  console.log(`First admin added: ${await createAdmin(admin)}`);
}

seed()
  .catch((error) => {
    console.error(error.issues?.[0]?.message ?? error);
    process.exitCode = 1;
  })
  .finally(() => getDb().$disconnect());
