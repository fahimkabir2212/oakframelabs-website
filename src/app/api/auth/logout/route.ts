import { endSession } from "@/features/auth/server/session";
import { route } from "@/shared/server/api";

export const POST = route(async () => {
  await endSession();
  return Response.json({ message: "You are signed out." });
});
