import { z } from "zod";
import { ApiError } from "@/shared/server/api";
import { getDb } from "@/shared/server/db";
import { deleteResume, uploadResume } from "@/shared/server/files";
import { email, limitByEmail, line, optionalLine, text } from "@/shared/server/form-schema";
import { notifyTeam } from "@/shared/server/notify-team";

const maxResumeBytes = 4 * 1024 * 1024;
/** The resume and the text around it. */
export const maxApplicationBytes = maxResumeBytes + 100 * 1024;

/** The first bytes of each type, so that another file with a changed name is refused. */
const resumeTypes: Record<string, number[]> = {
  ".pdf": [0x25, 0x50, 0x44, 0x46],
  ".doc": [0xd0, 0xcf, 0x11, 0xe0],
  ".docx": [0x50, 0x4b, 0x03, 0x04],
};

export const applicationSchema = z.object({
  name: line("Name"),
  email,
  role: line("Role"),
  link: optionalLine("Link to your work", 500).refine(
    (link) => !link || /^https?:\/\//i.test(link),
    "The link to your work has to start with https://.",
  ),
  why: text("Why this role"),
  resume: z
    .file({ error: "Resume is required." })
    .min(1, "Resume is required.")
    .max(maxResumeBytes, "The resume is too large. The limit is 4 MB."),
});

async function readResume(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const content = Buffer.from(await file.arrayBuffer());
  const start = Object.hasOwn(resumeTypes, extension) ? resumeTypes[extension] : undefined;
  if (!start?.every((byte, index) => content[index] === byte))
    throw new ApiError(422, "The resume has to be a PDF or Word file.", undefined, "resume");
  return { content, extension };
}

export async function saveApplication(input: z.infer<typeof applicationSchema>) {
  const { application, job: jobs } = getDb();
  const { name, email, role: jobTitle, link, why: motivation } = input;
  const { content, extension } = await readResume(input.resume);
  await limitByEmail((since) => application.count({ where: { email, createdAt: { gte: since } } }));
  const job = await jobs.findFirst({
    where: { title: jobTitle, status: "OPEN" },
    select: { id: true },
  });

  const resumeUrl = await uploadResume(content, extension);
  let id: string;
  try {
    ({ id } = await application.create({
      data: {
        name,
        email,
        link,
        motivation,
        jobTitle,
        jobId: job?.id,
        resumeUrl,
      },
    }));
  } catch (error) {
    // Nobody would find the resume without its application
    await deleteResume(resumeUrl).catch(console.error);
    throw error;
  }
  notifyTeam({
    subject: `Application from ${name}: ${jobTitle}`,
    heading: `${name} applied for a role`,
    path: `/admin/entries/applications/${id}`,
    details: { Name: name, Email: email, Role: jobTitle, Link: link },
    message: { label: "Why this role", text: motivation },
    replyTo: email,
  });
}
