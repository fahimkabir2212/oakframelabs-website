import { z } from "zod";
import { maxBodyBytes, postBody } from "@/features/blog/server/body-schema";
import type { Prisma } from "@/generated/prisma/client";
import { EmploymentType, JobStatus, SalaryPeriod, Team } from "@/generated/prisma/enums";
import { ApiError } from "@/shared/server/api";
import { refreshContent, type ContentKind } from "@/shared/server/content-cache";
import { deleteImage } from "@/shared/server/files";
import { line, optionalLine, text } from "@/shared/server/form-schema";
import { getAdminDb, notFoundError } from "./admin";

/** A checkbox is only part of the form when it is ticked. */
const checkbox = z.preprocess((value) => value === "on" || value === true, z.boolean());

/** One item on each line. */
const list = (label: string) =>
  z.preprocess(
    (value) =>
      (Array.isArray(value) ? value : String(value ?? "").split("\n"))
        .map((item) => String(item).trim())
        .filter(Boolean),
    z
      .array(z.string().max(200, `A line under ${label} is too long.`))
      .max(20, `${label} has too many lines.`),
  );

const wholeNumber = (label: string) =>
  z.coerce
    .number(`${label} has to be a number.`)
    .int(`${label} has to be a whole number.`)
    .min(0, `${label} can’t be below 0.`)
    .max(2_000_000_000, `${label} is too high.`);

const slug = line("Web address", 80).pipe(
  z
    .string()
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "The web address can only have small letters, numbers and single dashes, such as my-project.",
    ),
);

const amount = (label: string) =>
  z.preprocess((value) => (value === "" ? null : value), wholeNumber(label).nullable());

const image = {
  imageUrl: optionalLine("Picture", 500).refine(
    (url) => !url || url.startsWith("https://res.cloudinary.com/"),
    "Upload the picture here.",
  ),
  imageAlt: optionalLine("Description of the picture", 200),
};

const shown = { published: checkbox, position: wholeNumber("Order") };

const projectSchema = z.object({
  slug,
  title: line("Title"),
  category: line("Category"),
  summary: line("Summary", 300),
  brief: text("The brief", 2000),
  solution: text("What we built", 2000),
  featured: checkbox,
  ...image,
  ...shown,
});

const productSchema = z.object({
  slug,
  name: line("Name"),
  summary: line("Summary", 300),
  description: text("Description", 2000),
  features: list("Features"),
  ...image,
  ...shown,
});

const jobSchema = z
  .object({
    slug,
    title: line("Title"),
    team: z.enum(Team),
    employment: z.enum(EmploymentType),
    location: line("Location"),
    summary: line("Summary", 400),
    duties: list("What you’ll do"),
    requirements: list("What you’ll bring"),
    offers: list("What we offer"),
    salaryMin: amount("Salary from"),
    salaryMax: amount("Salary to"),
    salaryCurrency: line("Currency")
      .pipe(z.string().toUpperCase())
      .refine((code) => Intl.supportedValuesOf("currency").includes(code), {
        error: "Enter a currency code with three letters, such as USD.",
      }),
    salaryPeriod: z.enum(SalaryPeriod),
    status: z.enum(JobStatus),
    position: shown.position,
  })
  .refine(({ salaryMin, salaryMax }) => !salaryMin || !salaryMax || salaryMin <= salaryMax, {
    path: ["salaryMax"],
    error: "The higher salary is below the lower one.",
  });

const postSchema = z.object({
  slug,
  title: line("Title"),
  summary: line("Summary", 300),
  topic: line("Topic", 60),
  body: postBody,
  author: optionalLine("Author"),
  seoTitle: optionalLine("Search title", 120),
  seoDescription: optionalLine("Search description", 300),
  published: checkbox,
  ...image,
});

/** The text of a post can be long. The rest is small. */
export const maxContentBytes = maxBodyBytes + 100 * 1024;

/** As on the site. */
const orderBy = [{ position: "asc" as const }, { createdAt: "asc" as const }];

export const listProjects = async () => (await getAdminDb()).project.findMany({ orderBy });
export const listProducts = async () => (await getAdminDb()).product.findMany({ orderBy });
export const listJobs = async () =>
  (await getAdminDb()).job.findMany({
    orderBy,
    include: { _count: { select: { applications: true } } },
  });

export const listPosts = async () =>
  (await getAdminDb()).post.findMany({ omit: { body: true }, orderBy: { updatedAt: "desc" } });

/** The topics in use, to choose from. */
export const listTopics = async () =>
  (
    await (
      await getAdminDb()
    ).post.findMany({ distinct: "topic", select: { topic: true }, orderBy: { topic: "asc" } })
  ).map(({ topic }) => topic);

export const getProject = async (id: string) =>
  (await getAdminDb()).project.findUnique({ where: { id } });
export const getProduct = async (id: string) =>
  (await getAdminDb()).product.findUnique({ where: { id } });
export const getJob = async (id: string) => (await getAdminDb()).job.findUnique({ where: { id } });

export const getPost = async (id: string) =>
  (await getAdminDb()).post.findUnique({ where: { id } });

/** Says plainly what is wrong when the database refuses a change. */
function explain(error: unknown): never {
  const code = error instanceof Error && "code" in error ? error.code : undefined;
  if (code === "P2002")
    throw new ApiError(409, "This web address or name is already used by another one.");
  if (code === "P2025") throw notFoundError();
  throw error;
}

/** Adds something new, or changes what has this id. Gives the id. */
export async function saveContent(kind: ContentKind, id: string | null, body: unknown) {
  const db = await getAdminDb();
  let oldImage: string | null | undefined;
  let newImage: string | null | undefined;
  let savedId = id;
  try {
    if (kind === "projects") {
      const data = projectSchema.parse(body);
      newImage = data.imageUrl;
      if (id) {
        oldImage = (await db.project.findUnique({ where: { id } }))?.imageUrl;
        await db.project.update({ where: { id }, data });
      } else savedId = (await db.project.create({ data })).id;
    } else if (kind === "products") {
      const data = productSchema.parse(body);
      newImage = data.imageUrl;
      if (id) {
        oldImage = (await db.product.findUnique({ where: { id } }))?.imageUrl;
        await db.product.update({ where: { id }, data });
      } else savedId = (await db.product.create({ data })).id;
    } else if (kind === "posts") {
      const data = postSchema.parse(body);
      const old = id ? await db.post.findUnique({ where: { id } }) : null;
      if (id && !old) throw notFoundError();
      oldImage = old?.imageUrl;
      newImage = data.imageUrl;
      // Links to an address that people have seen keep working
      const oldSlugs = (old?.oldSlugs ?? []).filter((slug) => slug !== data.slug);
      if (old?.publishedAt && old.slug !== data.slug) oldSlugs.push(old.slug);
      const publishedAt = old?.publishedAt ?? (data.published ? new Date() : null);
      const post = { ...data, body: data.body as Prisma.InputJsonObject, oldSlugs, publishedAt };
      if (old) await db.post.update({ where: { id: old.id }, data: post });
      else savedId = (await db.post.create({ data: post })).id;
    } else {
      const data = jobSchema.parse(body);
      if (id) await db.job.update({ where: { id }, data });
      else savedId = (await db.job.create({ data })).id;
    }
  } catch (error) {
    explain(error);
  }
  refreshContent(kind);
  if (oldImage && oldImage !== newImage) await deleteImage(oldImage);
  return savedId;
}

export async function deleteContent(kind: ContentKind, id: string) {
  const db = await getAdminDb();
  let image: string | null = null;
  try {
    if (kind === "projects") image = (await db.project.delete({ where: { id } })).imageUrl;
    else if (kind === "products") image = (await db.product.delete({ where: { id } })).imageUrl;
    else if (kind === "posts") image = (await db.post.delete({ where: { id } })).imageUrl;
    else await db.job.delete({ where: { id } });
  } catch (error) {
    explain(error);
  }
  refreshContent(kind);
  if (image) await deleteImage(image);
}
