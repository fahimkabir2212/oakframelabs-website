import type { ComponentType } from "react";
import { UploadedPicture } from "@/shared/components/uploaded-picture";
import { pictureShapes } from "@/shared/config/picture-shapes";
import type { Product } from "../data/products";
import { BillingPicture } from "./billing-picture";
import { FlowPicture } from "./flow-picture";
import { MonitorPicture } from "./monitor-picture";

const pictures: Partial<Record<string, ComponentType<{ className: string }>>> = {
  monitor: MonitorPicture,
  flow: FlowPicture,
  billing: BillingPicture,
};

type ProductPictureProps = {
  product: Product;
  /** Tailwind height classes of a drawn picture. An uploaded one has a shape of its own. */
  className: string;
};

export function ProductPicture({ product, className }: ProductPictureProps) {
  const { imageUrl, imageAlt, picture } = product;
  const Drawn = imageUrl ? undefined : pictures[picture ?? ""];

  if (Drawn) return <Drawn className={className} />;
  return (
    <UploadedPicture url={imageUrl} alt={imageAlt} className={pictureShapes.products.className} />
  );
}
