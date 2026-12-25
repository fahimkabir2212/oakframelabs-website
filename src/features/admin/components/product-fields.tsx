import type { Product } from "@/generated/prisma/client";
import { InputField, SwitchField, TextareaField } from "./fields";
import { FormColumns, FormSection, ListField, PositionField, SlugField } from "./form-parts";
import { ImageField } from "./image-field";

export function ProductFields({ product }: { product: Product | null }) {
  return (
    <FormColumns
      side={
        <>
          <FormSection title="On the site">
            <SwitchField
              id="published"
              label="Published"
              hint="Shown on the products page."
              name="published"
              defaultChecked={product?.published}
            />
            <PositionField id="position" value={product?.position} />
          </FormSection>
          <FormSection title="Picture">
            <ImageField
              use="products"
              url={product?.imageUrl ?? ""}
              alt={product?.imageAlt ?? ""}
            />
          </FormSection>
        </>
      }
    >
      <FormSection title="Details">
        <InputField
          id="name"
          label="Name"
          name="name"
          defaultValue={product?.name}
          maxLength={120}
          required
        />
        <SlugField id="slug" value={product?.slug} />
        <TextareaField
          id="summary"
          label="Summary"
          name="summary"
          defaultValue={product?.summary}
          maxLength={300}
          required
        />
        <TextareaField
          id="description"
          label="Description"
          name="description"
          defaultValue={product?.description}
          maxLength={2000}
          required
        />
        <ListField id="features" label="Features" name="features" items={product?.features} />
      </FormSection>
    </FormColumns>
  );
}
