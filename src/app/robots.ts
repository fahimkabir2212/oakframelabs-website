import type { MetadataRoute } from "next";
import { site } from "@/shared/config/site";

export default function robots(): MetadataRoute.Robots {
  if (process.env.NODE_ENV === "production" && site.url.includes("localhost")) {
    console.warn("Set the live address in src/shared/config/site.ts before launch.");
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
