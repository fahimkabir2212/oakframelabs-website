import { SubmitButton } from "@/shared/components/submit-button";
import { ContactFields } from "@/shared/components/contact-fields";
import { Field, Select, TextareaField } from "@/shared/components/fields";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import type { Product } from "../data/products";
import { getProducts } from "../server/get-products";

/** The product is the one that is chosen at first. */
export async function DemoForm({ product }: { product: Product }) {
  const id = `demo-${product.slug}`;
  const productNames = (await getProducts()).map(({ name }) => name);

  return (
    <Form label={`Demo of ${product.name}`} endpoint={formEndpoints.demo}>
      <ContactFields id={id} />
      <Field id={`${id}-product`} label="Product" full>
        <Select
          id={`${id}-product`}
          name="product"
          options={productNames}
          defaultValue={product.name}
        />
      </Field>
      <TextareaField
        id={`${id}-message`}
        label="What would you like to see?"
        name="message"
        maxLength={5000}
        required
      />
      <SubmitButton tone="dark">Request demo</SubmitButton>
    </Form>
  );
}
