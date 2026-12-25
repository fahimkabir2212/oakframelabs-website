import { adminRoute } from "@/features/admin/server/admin";
import { getResumeLink } from "@/features/admin/server/entries";

/** Sends an admin on to the resume of an application, through a link that expires. */
export const GET = adminRoute<RouteContext<"/api/admin/resumes/[id]">>(
  async (_request, { params }) =>
    new Response(null, {
      status: 302,
      headers: {
        Location: await getResumeLink((await params).id),
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    }),
);
