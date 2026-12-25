import { requireUser } from "@/features/auth/server/session";
import { ApiError, route } from "@/shared/server/api";
import { getDb } from "@/shared/server/db";

/** The database for the admin panel. Refuses anyone who isn't signed in as an admin. */
export async function getAdminDb() {
  await requireUser("ADMIN");
  return getDb();
}

/** A route handler that only admins get into. */
export function adminRoute<Context = unknown>(
  handler: (request: Request, context: Context) => Promise<Response>,
) {
  return route<Context>(async (request, context) => {
    await requireUser("ADMIN");
    return handler(request, context);
  });
}

export const notFoundError = () => new ApiError(404, "This no longer exists.");
