import { cookies } from "next/headers";
import { Suspense, type ReactNode } from "react";
import { PanelHeader } from "@/features/admin/components/panel-header";
import { PanelLoading } from "@/features/admin/components/panel-loading";
import { PanelSidebar } from "@/features/admin/components/panel-sidebar";
import { RestoreSignIn } from "@/features/admin/components/restore-sign-in";
import { getPanel } from "@/features/admin/server/dashboard";
import { SidebarInset, SidebarProvider } from "@/shared/ui/sidebar";

/**
 * The menu and the bar around every page, only for admins. Anyone else sees nothing of it
 * while the sign-in is renewed or the sign-in page opens. The sidebar stays as they left it.
 */
async function Panel({ children }: { children: ReactNode }) {
  const panel = await getPanel();
  if (!panel) return <RestoreSignIn placeholder={<PanelLoading />} />;
  const isOpen = (await cookies()).get("sidebar_state")?.value !== "false";

  return (
    <SidebarProvider defaultOpen={isOpen}>
      <PanelSidebar panel={panel} />
      <SidebarInset className="min-w-0">
        <PanelHeader />
        <div className="mx-auto w-full max-w-7xl p-4 lg:p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default function PanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<PanelLoading />}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}
