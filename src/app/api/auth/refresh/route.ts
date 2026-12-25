import { publicUser, refreshSession } from "@/features/auth/server/session";
import { route } from "@/shared/server/api";

export const POST = route(async () => {
  return Response.json({ user: publicUser(await refreshSession()) });
});
