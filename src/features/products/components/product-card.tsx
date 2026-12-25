import Link from "next/link";
import type { Product } from "../data/products";
import { ProductPicture } from "./product-picture";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link className="group/card flex flex-col gap-4" href="/products">
      <ProductPicture product={product} className="h-[360px] sm:h-[400px]" />
      <div>
        <h3 className="decoration-1 underline-offset-[5px] group-hover/card:underline">
          {product.name}
        </h3>
        <p className="text-quiet">{product.summary}</p>
      </div>
    </Link>
  );
}
