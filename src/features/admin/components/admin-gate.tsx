import { Suspense, type ReactNode } from "react";
import { getCurrentUser } from "@/features/auth/server/session";
import { PageSkeleton } from "./page-skeleton";
import { RestoreSignIn } from "./restore-sign-in";

async function OnlyAdmins({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  return user?.role === "ADMIN" ? children : <RestoreSignIn placeholder={<PageSkeleton />} />;
}

/**
 * Around the content of every page in the panel: it is only rendered for admins. The
 * functions that read the data check this again themselves.
 */
export function AdminGate({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <OnlyAdmins>{children}</OnlyAdmins>
    </Suspense>
  );
}
