import { ProductSection, getProducts } from "@/features/products";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";
import { pageMetadata } from "@/shared/seo/metadata";
import { BreadcrumbStructuredData } from "@/shared/seo/structured-data";

export const metadata = pageMetadata({
  title: "Business software products",
  description:
    "Software products designed, built and run by the Oakframe Labs team. Use them from day one, or ask us to customize them for your business.",
  path: "/products",
});

export default async function Page() {
  const products = await getProducts();

  return (
    <>
      <BreadcrumbStructuredData trail={[{ name: "Products", path: "/products" }]} />
      <PageHero>
        <h1 className="max-w-[560px]">Software products built by our team</h1>
        <Lead>Ready to use from day one, and open to customization for your business.</Lead>
      </PageHero>
      <PageTransition>
        {products.map((product, index) => (
          <ProductSection key={product.slug} product={product} alternate={index % 2 === 1} />
        ))}
      </PageTransition>
    </>
  );
}
