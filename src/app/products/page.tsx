import type { Metadata } from "next";
import { ProductSection, products } from "@/features/products";
import { Lead, PageHero } from "@/shared/components/page-hero";
import { PageTransition } from "@/shared/components/page-transition";

export const metadata: Metadata = {
  title: "Products",
  description: "Oakframe Monitor, Oakframe Flow and Oakframe Billing: software products built by our team.",
};

export default function Page() {
  return (
    <>
      <PageHero>
        <h1 className="max-w-[560px]">Software products built by our team</h1>
        <Lead>Ready to use from day one, and open to customization for your business.</Lead>
      </PageHero>
      <PageTransition>
        {products.map((product, index) => (
          <ProductSection key={product.id} product={product} alternate={index % 2 === 1} />
        ))}
      </PageTransition>
    </>
  );
}
