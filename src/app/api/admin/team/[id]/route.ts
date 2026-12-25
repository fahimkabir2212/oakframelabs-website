import { adminRoute } from "@/features/admin/server/admin";
import { removeMember } from "@/features/admin/server/team";

export const DELETE = adminRoute<RouteContext<"/api/admin/team/[id]">>(
  async (_request, { params }) => {
    await removeMember((await params).id);
    return Response.json({ message: "Removed." });
  },
);
