import { cacheLife } from "next/cache";

/** The current year. Cached, so that pages stay static, and looked up again every day. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
