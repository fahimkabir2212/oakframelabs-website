import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Scrollbar } from "@/shared/components/scrollbar";
import { Toasts } from "@/shared/components/toasts";
import { site } from "@/shared/config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Lets search results show large pictures of the site
  robots: { "max-image-preview": "large" },
};

export const viewport: Viewport = {
  themeColor: "#050608",
};

/** Shared by the website and the admin panel, which each have a layout of their own. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-svh flex-col">
        {children}
        <Scrollbar />
        <Toasts />
      </body>
    </html>
  );
}
