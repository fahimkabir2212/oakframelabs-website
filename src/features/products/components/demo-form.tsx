import { SubmitButton } from "@/shared/components/button";
import { ContactFields } from "@/shared/components/contact-fields";
import { Field, Select, TextareaField } from "@/shared/components/fields";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { products, type Product } from "../data/products";

const productNames = products.map(({ name }) => name);

/** The product is the one that is chosen at first. */
export function DemoForm({ product }: { product: Product }) {
  const id = `demo-${product.id}`;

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
        required
      />
      <SubmitButton tone="dark">Request demo</SubmitButton>
    </Form>
  );
}
