import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminToaster } from "@/features/admin/components/admin-toaster";
import { inter } from "@/shared/config/font";
import { site } from "@/shared/config/site";
import { rootMetadata } from "@/shared/seo/root-metadata";
import { TooltipProvider } from "@/shared/ui/tooltip";
import "./admin.css";

export const metadata: Metadata = {
  ...rootMetadata,
  title: `Admin | ${site.name}`,
  // Not for search engines
  robots: { index: false, follow: false },
};

/** A root layout, apart from the website's: the panel looks like shadcn/ui. */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <TooltipProvider>{children}</TooltipProvider>
        <AdminToaster />
      </body>
    </html>
  );
}
