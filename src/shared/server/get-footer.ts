import { cacheLife, cacheTag } from "next/cache";
import { defaultFooter, type Footer } from "@/shared/config/footer";
import { hasDatabase } from "./content-cache";
import { getDb } from "./db";

/** The footer of every page. Cached like the content of the pages, until an admin saves it. */
export async function getFooter(): Promise<Footer> {
  "use cache";
  cacheLife("hours");
  cacheTag("footer");
  if (!hasDatabase()) return defaultFooter;
  const saved = await getDb().footer.findUnique({
    where: { id: 1 },
    omit: { id: true, updatedAt: true },
  });
  // The lists were checked when they were saved
  return (saved as Footer | null) ?? defaultFooter;
}
