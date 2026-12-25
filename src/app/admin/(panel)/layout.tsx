import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { AdminNav } from "@/features/admin/components/admin-nav";
import { Logo } from "@/shared/components/logo";

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex grow flex-col md:flex-row">
      <header className="flex flex-col gap-4 bg-ink px-5 py-4 md:sticky md:top-0 md:h-svh md:w-[232px] md:shrink-0 md:gap-7 md:overflow-y-auto md:py-7">
        <Link className="self-start md:px-3" href="/admin">
          <Logo className="w-[140px]" />
        </Link>
        {/* Which page is open is only known once someone asks for it */}
        <Suspense fallback={<div className="h-10" />}>
          <AdminNav />
        </Suspense>
      </header>
      <main className="on-light flex min-w-0 grow flex-col bg-mist px-5 py-8 text-ink md:px-10 md:py-10">
        <div className="w-full max-w-[1040px]">{children}</div>
      </main>
    </div>
  );
}
