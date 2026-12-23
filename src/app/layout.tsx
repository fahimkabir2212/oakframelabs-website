import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Scrollbar } from "@/shared/components/scrollbar";
import { SiteFooter } from "@/shared/components/site-footer";
import { SiteHeader } from "@/shared/components/site-header";
import { SmoothScroll } from "@/shared/components/smooth-scroll";
import { site } from "@/shared/config/site";
import { SiteStructuredData } from "@/shared/seo/structured-data";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-svh flex-col">
        <SiteStructuredData />
        <SmoothScroll />
        <a
          className="absolute -top-15 left-4 z-20 bg-mist px-4 py-2.5 text-ink underline focus:top-4"
          href="#main"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex grow flex-col">{children}</main>
        <SiteFooter />
        <Scrollbar />
      </body>
    </html>
  );
}
