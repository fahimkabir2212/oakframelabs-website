import { isEntryKind } from "@/features/admin/data/kinds";
import { adminRoute, notFoundError } from "@/features/admin/server/admin";
import { deleteEntry, updateEntry } from "@/features/admin/server/entries";
import { readBody } from "@/shared/server/api";

type Context = RouteContext<"/api/admin/entries/[kind]/[id]">;

async function readParams({ params }: Context) {
  const { kind, id } = await params;
  if (!isEntryKind(kind)) throw notFoundError();
  return { kind, id };
}

/** Changes the status and the notes. */
export const PATCH = adminRoute<Context>(async (request, context) => {
  const { kind, id } = await readParams(context);
  await updateEntry(kind, id, await readBody(request));
  return Response.json({ message: "Saved." });
});

export const DELETE = adminRoute<Context>(async (_request, context) => {
  const { kind, id } = await readParams(context);
  await deleteEntry(kind, id);
  return Response.json({ message: "Deleted." });
});
