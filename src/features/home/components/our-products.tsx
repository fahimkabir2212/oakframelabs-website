import { ProductCard, products } from "@/features/products";

export function OurProducts() {
  return (
    <section className="section joined">
      <div>
        <div className="section-head">
          <h2>Our products</h2>
          <p className="quiet">
            Alongside client work, we develop and run our own software products.
          </p>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
