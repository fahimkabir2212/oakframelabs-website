import { isContentKind } from "@/features/admin/data/kinds";
import { adminRoute, notFoundError } from "@/features/admin/server/admin";
import { maxContentBytes, saveContent } from "@/features/admin/server/content";
import { readBody } from "@/shared/server/api";

/** Adds a project, a product, a job or a post. */
export const POST = adminRoute<RouteContext<"/api/admin/content/[kind]">>(
  async (request, { params }) => {
    const { kind } = await params;
    if (!isContentKind(kind)) throw notFoundError();
    const id = await saveContent(kind, null, await readBody(request, maxContentBytes));
    return Response.json({ message: "Added.", id }, { status: 201 });
  },
);
