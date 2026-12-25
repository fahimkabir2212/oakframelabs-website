import { isContentKind } from "@/features/admin/data/kinds";
import { adminRoute, notFoundError } from "@/features/admin/server/admin";
import { deleteContent, maxContentBytes, saveContent } from "@/features/admin/server/content";
import { readBody } from "@/shared/server/api";

type Context = RouteContext<"/api/admin/content/[kind]/[id]">;

async function readParams({ params }: Context) {
  const { kind, id } = await params;
  if (!isContentKind(kind)) throw notFoundError();
  return { kind, id };
}

/** Replaces every field. */
export const PUT = adminRoute<Context>(async (request, context) => {
  const { kind, id } = await readParams(context);
  await saveContent(kind, id, await readBody(request, maxContentBytes));
  return Response.json({ message: "Saved." });
});

export const DELETE = adminRoute<Context>(async (_request, context) => {
  const { kind, id } = await readParams(context);
  await deleteContent(kind, id);
  return Response.json({ message: "Deleted." });
});
