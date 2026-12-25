import { Modal } from "@/shared/components/modal";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import type { Product } from "../data/products";
import { DemoForm } from "./demo-form";
import { ProductPicture } from "./product-picture";

type ProductSectionProps = {
  product: Product;
  /** Light background, with the picture on the left. */
  alternate: boolean;
};

export function ProductSection({ product, alternate }: ProductSectionProps) {
  const columns = alternate
    ? "md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    : "md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]";

  return (
    <Section
      light={alternate}
      contentClass={`grid grid-cols-1 items-center gap-split ${columns}`}
    >
      <Reveal className="flex flex-col gap-[18px]">
        <h2>{product.name}</h2>
        <p className="max-w-[440px] text-quiet">{product.description}</p>
        <ul className="pt-2 text-md">
          {product.features.map((feature) => (
            <li key={feature} className="border-t border-line py-3">
              {feature}
            </li>
          ))}
        </ul>
        <Modal
          buttonLabel="Ask for a demo"
          buttonTone={alternate ? "dark" : "default"}
          title="Ask for a demo"
          subtitle={product.name}
        >
          <DemoForm product={product} />
        </Modal>
      </Reveal>
      <Reveal className={alternate ? "md:-order-1" : ""}>
        <ProductPicture product={product} className="h-[360px] sm:h-[380px] md:h-[460px]" />
      </Reveal>
    </Section>
  );
}
