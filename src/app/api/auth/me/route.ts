import { publicUser, requireUser } from "@/features/auth/server/session";
import { route } from "@/shared/server/api";

export const GET = route(async () => Response.json({ user: publicUser(await requireUser()) }));
