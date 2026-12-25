import { ProductCard, getProducts } from "@/features/products";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";

export async function OurProducts() {
  const products = await getProducts();
  if (products.length === 0) return null;

  return (
    <Section spacing="joined">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-3">
        <h2>Our products</h2>
        <p className="max-w-[420px] text-quiet">
          Alongside client work, we develop and run our own software products.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 gap-9 lg:grid-cols-3 lg:gap-6">
        {products.map((product) => (
          <Reveal key={product.slug}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
