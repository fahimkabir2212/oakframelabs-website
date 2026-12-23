import { ButtonLink } from "@/shared/components/button";
import type { Product } from "../data/products";
import { ProductPicture } from "./product-picture";

type ProductSectionProps = {
  product: Product;
  /** Light background, with the picture on the left. */
  alternate: boolean;
};

export function ProductSection({ product, alternate }: ProductSectionProps) {
  return (
    <section className={alternate ? "section light" : "section"}>
      <div className={alternate ? "product flip" : "product"}>
        <div className="product-text">
          <h2>{product.name}</h2>
          <p className="quiet">{product.description}</p>
          <ul className="features">
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <ButtonLink
            href={`/contact?topic=${encodeURIComponent(product.name)}`}
            tone={alternate ? "dark" : "default"}
          >
            Ask for a demo
          </ButtonLink>
        </div>
        <ProductPicture id={product.id} />
      </div>
    </section>
  );
}
