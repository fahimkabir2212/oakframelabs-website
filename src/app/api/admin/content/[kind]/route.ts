import { isContentKind } from "@/features/admin/data/kinds";
import { adminRoute, notFoundError } from "@/features/admin/server/admin";
import { saveContent } from "@/features/admin/server/content";
import { readBody } from "@/shared/server/api";

/** Adds a project, a product or a job. */
export const POST = adminRoute<RouteContext<"/api/admin/content/[kind]">>(
  async (request, { params }) => {
    const { kind } = await params;
    if (!isContentKind(kind)) throw notFoundError();
    await saveContent(kind, null, await readBody(request));
    return Response.json({ message: "Added." }, { status: 201 });
  },
);
