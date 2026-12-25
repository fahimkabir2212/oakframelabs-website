import type { Product } from "@/generated/prisma/client";
import { InputField, TextareaField } from "@/shared/components/fields";
import { Checkbox, ListField, PositionField, SlugField } from "./form-parts";
import { ImageField } from "./image-field";

export function ProductFields({ product }: { product: Product | null }) {
  return (
    <>
      <InputField id="name" label="Name" name="name" defaultValue={product?.name} maxLength={120} required />
      <SlugField id="slug" value={product?.slug} />
      <PositionField id="position" value={product?.position} />
      <TextareaField id="summary" label="Summary" name="summary" defaultValue={product?.summary} maxLength={300} required />
      <TextareaField
        id="description"
        label="Description"
        name="description"
        defaultValue={product?.description}
        maxLength={2000}
        required
      />
      <ListField id="features" label="Features" name="features" items={product?.features} />
      <ImageField url={product?.imageUrl ?? ""} />
      <InputField
        id="imageAlt"
        label="What the picture shows"
        name="imageAlt"
        defaultValue={product?.imageAlt ?? ""}
        maxLength={200}
      />
      <div className="col-span-full">
        <Checkbox label="Show it on the site" name="published" defaultChecked={product?.published} />
      </div>
    </>
  );
}
