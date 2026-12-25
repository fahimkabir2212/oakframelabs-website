import type { ComponentType } from "react";
import { UploadedPicture } from "@/shared/components/uploaded-picture";
import type { Product } from "../data/products";
import { BillingPicture } from "./billing-picture";
import { FlowPicture } from "./flow-picture";
import { MonitorPicture } from "./monitor-picture";

const pictures: Partial<Record<string, ComponentType<{ className: string }>>> = {
  monitor: MonitorPicture,
  flow: FlowPicture,
  billing: BillingPicture,
};

export function ProductPicture({ product, className }: { product: Product; className: string }) {
  const { imageUrl, imageAlt, picture } = product;
  const Drawn = imageUrl ? undefined : pictures[picture ?? ""];

  if (Drawn) return <Drawn className={className} />;
  return <UploadedPicture url={imageUrl} alt={imageAlt} className={className} />;
}
