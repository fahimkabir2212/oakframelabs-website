import Link from "next/link";
import type { Product } from "../data/products";
import { ProductPicture } from "./product-picture";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="product-card" href="/products">
      <ProductPicture id={product.id} />
      <div>
        <h3>{product.name}</h3>
        <p className="quiet">{product.summary}</p>
      </div>
    </Link>
  );
}
