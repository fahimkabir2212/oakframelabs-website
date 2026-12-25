import type { ApplicationStatus, JobStatus, RequestStatus } from "@/generated/prisma/client";

/** What people send through the forms. */
export const entryKinds = {
  messages: { title: "Messages", one: "Message", about: "Topic", empty: "No messages yet." },
  demos: {
    title: "Demo requests",
    one: "Demo request",
    about: "Product",
    empty: "No demo requests yet.",
  },
  applications: {
    title: "Applications",
    one: "Application",
    about: "Role",
    empty: "No applications yet.",
  },
};

/** What the site shows. */
export const contentKinds = {
  projects: { title: "Projects", one: "project", page: "/work" },
  products: { title: "Products", one: "product", page: "/products" },
  jobs: { title: "Jobs", one: "job", page: "/careers" },
  posts: { title: "Blog posts", one: "blog post", page: "/blog" },
};

export type EntryKind = keyof typeof entryKinds;

export const isEntryKind = (kind: string): kind is EntryKind => Object.hasOwn(entryKinds, kind);
export const isContentKind = (kind: string): kind is keyof typeof contentKinds =>
  Object.hasOwn(contentKinds, kind);

/** For projects and products. */
export const shownLabels = { PUBLISHED: "Published", HIDDEN: "Hidden" };

export const postLabels = { PUBLISHED: "Published", DRAFT: "Draft" };

const requestLabels: Record<RequestStatus, string> = {
  NEW: "New",
  IN_PROGRESS: "In progress",
  DONE: "Done",
  SPAM: "Spam",
};

const applicationLabels: Record<ApplicationStatus, string> = {
  NEW: "New",
  REVIEWING: "Reviewing",
  INTERVIEW: "Interview",
  OFFER: "Offer",
  HIRED: "Hired",
  REJECTED: "Rejected",
  SPAM: "Spam",
};

/** The statuses that an entry can have, with their names. */
export const entryStatuses: Record<EntryKind, Record<string, string>> = {
  messages: requestLabels,
  demos: requestLabels,
  applications: applicationLabels,
};

/** Where a status stands, for its colour. */
export function statusTone(status: string) {
  if (status === "NEW") return "new";
  if (["DONE", "HIRED", "OPEN", "PUBLISHED"].includes(status)) return "good";
  return ["IN_PROGRESS", "REVIEWING", "INTERVIEW", "OFFER"].includes(status) ? "active" : "off";
}

export const jobStatusLabels: Record<JobStatus, string> = {
  DRAFT: "Draft",
  OPEN: "Open",
  CLOSED: "Closed",
};
