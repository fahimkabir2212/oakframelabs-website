import { adminRoute } from "@/features/admin/server/admin";
import { addMember, memberSchema } from "@/features/admin/server/team";
import { readInput, siteOrigin } from "@/shared/server/api";

/** Adds an admin and invites them by email. */
export const POST = adminRoute(async (request) => {
  const member = await readInput(request, memberSchema);
  await addMember(member, siteOrigin(request));
  return Response.json({ message: `${member.name} was invited.` }, { status: 201 });
});
