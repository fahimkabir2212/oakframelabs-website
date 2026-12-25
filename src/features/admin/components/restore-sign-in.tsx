"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { callApi, refreshSignIn } from "../call-api";

/**
 * Client component, shown when nobody is signed in: the access token may just have run
 * out. Shows the placeholder while it gets a new one and shows the page again, or goes to the sign-in page.
 */
export function RestoreSignIn({ placeholder }: { placeholder: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    let left = false;
    async function restore() {
      const isAdmin =
        (await refreshSignIn()) && (await callApi("/api/auth/me", "GET")).user?.role === "ADMIN";
      if (left) return;
      if (isAdmin) router.refresh();
      else router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
    }
    restore();
    return () => {
      left = true;
    };
  }, [router, pathname]);

  return placeholder;
}
