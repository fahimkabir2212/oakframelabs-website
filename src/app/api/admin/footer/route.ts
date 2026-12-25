import { adminRoute } from "@/features/admin/server/admin";
import { saveFooter } from "@/features/admin/server/footer";
import { readBody } from "@/shared/server/api";

/** Replaces the whole footer. */
export const PUT = adminRoute(async (request) => {
  await saveFooter(await readBody(request));
  return Response.json({ message: "Saved. The footer is on the site." });
});
