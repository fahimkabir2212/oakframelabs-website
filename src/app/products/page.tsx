import type { Metadata } from "next";
import { ProductSection, products } from "@/features/products";
import ribbons from "@/shared/assets/ribbons.webp";
import { PageHero } from "@/shared/components/page-hero";

export const metadata: Metadata = {
  title: "Products",
  description: "Oakframe Monitor, Oakframe Flow and Oakframe Billing: software products built by our team.",
};

export default function Page() {
  return (
    <>
      <PageHero name="products" image={ribbons}>
        <h1>Software products built by our team</h1>
        <p className="lead">
          Ready to use from day one, and open to customization for your business.
        </p>
      </PageHero>

      {products.map((product, index) => (
        <ProductSection key={product.id} product={product} alternate={index % 2 === 1} />
      ))}
    </>
  );
}
