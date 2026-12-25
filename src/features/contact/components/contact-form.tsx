import { SubmitButton } from "@/shared/components/submit-button";
import { ContactFields } from "@/shared/components/contact-fields";
import { Field, Select, TextareaField } from "@/shared/components/fields";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { topics } from "../data/topics";

export function ContactForm() {
  return (
    <Form label="Contact" endpoint={formEndpoints.contact}>
      <ContactFields id="contact" />
      <Field id="contact-topic" label="I’m interested in" full>
        <Select id="contact-topic" name="topic" options={topics} />
      </Field>
      <TextareaField
        id="contact-message"
        label="What would you like to build?"
        name="message"
        maxLength={5000}
        required
      />
      <SubmitButton>Send message</SubmitButton>
    </Form>
  );
}
