import { z } from "zod";
import {
  footerLimits,
  linkHint,
  linkPattern,
  networks,
  profileHint,
  profilePattern,
  type Network,
} from "@/shared/config/footer";
import { refreshContent } from "@/shared/server/content-cache";
import { email, line } from "@/shared/server/form-schema";
import { getAdminDb } from "./admin";

const address = line("Link", 500).pipe(
  z.string().regex(new RegExp(`^(${linkPattern})$`), linkHint),
);

const link = z.object({ label: line("Text", 60), href: address });

const social = z
  .object({
    network: z.enum(Object.keys(networks) as Network[], "Choose a network."),
    url: line("Address", 500),
  })
  .refine(({ network, url }) => new RegExp(`^${profilePattern(network)}$`, "i").test(url), {
    path: ["url"],
    error: ({ input }) => profileHint((input as { network: Network }).network),
  })
  .transform(({ network, url }) => ({ network, url: url.replace(/^http:/i, "https:") }));

const footerSchema = z.object({
  heading: line("Heading"),
  buttonLabel: line("Text of the button", 40),
  buttonHref: address,
  email: z.preprocess((value) => String(value ?? "").trim() || null, email.nullable()),
  groups: z
    .array(
      z.object({
        title: line("Title", 40),
        links: z
          .array(link, "Every column needs a link.")
          .min(1, "Every column needs a link.")
          .max(footerLimits.links, `A column can have ${footerLimits.links} links.`),
      }),
    )
    .max(footerLimits.groups, `There is room for ${footerLimits.groups} columns.`)
    .default([]),
  socials: z
    .array(social)
    .max(footerLimits.socials, `There is room for ${footerLimits.socials} social links.`)
    .default([]),
});

/**
 * Turns the names of the form, such as "groups.0.links.2.href", into lists. Other names
 * stay as they are, and so do lists that came as JSON.
 */
function readLists(body: object) {
  const result: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(body)) {
    if (!/^(groups|socials)(\.\d{1,2}\.[a-z]+){1,2}$/.test(name)) {
      result[name] = value;
      continue;
    }
    const path = name.split(".");
    const last = path.pop() as string;
    let place = result;
    path.forEach((key, index) => {
      place[key] ??= index % 2 === 0 ? [] : {};
      place = place[key] as Record<string, unknown>;
    });
    place[last] = value;
  }
  return result;
}

/** What was saved last, or null while the site still has its first footer. */
export const getSavedFooter = async () =>
  (await getAdminDb()).footer.findUnique({ where: { id: 1 } });

export async function saveFooter(body: object) {
  const db = await getAdminDb();
  const data = footerSchema.parse(readLists(body));
  await db.footer.upsert({ where: { id: 1 }, create: data, update: data });
  refreshContent("footer");
}
