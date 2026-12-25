import { adminRoute } from "@/features/admin/server/admin";
import { inviteAgain } from "@/features/admin/server/team";
import { siteOrigin } from "@/shared/server/api";

/** Sends the invitation again, with a new password. */
export const POST = adminRoute<RouteContext<"/api/admin/team/[id]/invitation">>(
  async (request, { params }) => {
    await inviteAgain((await params).id, siteOrigin(request));
    return Response.json({ message: "The invitation was sent again." });
  },
);
