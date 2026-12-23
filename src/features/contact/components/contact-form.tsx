import { Suspense } from "react";
import { SubmitButton } from "@/shared/components/button";
import { Field, InputField, Select, TextareaField } from "@/shared/components/fields";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { topics } from "../data/topics";
import { TopicSelect } from "./topic-select";

export function ContactForm() {
  const topicProps = { id: "contact-topic", name: "topic", options: topics };

  return (
    <Form label="Contact" endpoint={formEndpoints.contact}>
      <InputField id="contact-name" label="Name" name="name" autoComplete="name" required />
      <InputField
        id="contact-email"
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <InputField id="contact-company" label="Company" name="company" autoComplete="organization" />
      <Field id="contact-topic" label="I’m interested in">
        {/* The page is prerendered without an address, so the plain list shows until it is known. */}
        <Suspense fallback={<Select {...topicProps} />}>
          <TopicSelect {...topicProps} />
        </Suspense>
      </Field>
      <TextareaField
        id="contact-message"
        label="What would you like to build?"
        name="message"
        required
      />
      <SubmitButton>Send message</SubmitButton>
    </Form>
  );
}
