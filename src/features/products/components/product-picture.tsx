import type { ProductId } from "../data/products";
import { BillingPicture } from "./billing-picture";
import { FlowPicture } from "./flow-picture";
import { MonitorPicture } from "./monitor-picture";

const pictures = {
  monitor: MonitorPicture,
  flow: FlowPicture,
  billing: BillingPicture,
};

export function ProductPicture({ id }: { id: ProductId }) {
  const Picture = pictures[id];

  return <Picture />;
}
