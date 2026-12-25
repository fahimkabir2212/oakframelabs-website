import { cacheLife, cacheTag } from "next/cache";
import { hasDatabase } from "@/shared/server/content-cache";
import { getDb } from "@/shared/server/db";
import { sampleProducts, type Product } from "../data/products";

/** The products on the site, in order. */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  if (!hasDatabase()) return sampleProducts;
  return getDb().product.findMany({
    where: { published: true },
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    select: {
      slug: true,
      name: true,
      summary: true,
      description: true,
      features: true,
      picture: true,
      imageUrl: true,
      imageAlt: true,
    },
  });
}
