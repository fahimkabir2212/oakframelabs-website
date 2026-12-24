import { SubmitButton } from "@/shared/components/button";
import { Field, InputField, Select, TextareaField } from "@/shared/components/fields";
import { FileField } from "@/shared/components/file-field";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { openApplication, roles } from "../data/roles";

const roleOptions = [...roles.map((role) => role.title), openApplication];

type ApplicationFormProps = {
  /**
   * Start of the field ids. Different on every page, because Next.js keeps the
   * pages a visitor came from in the document.
   */
  id: string;
  /** The role that is chosen at first. */
  role?: string;
};

export function ApplicationForm({ id, role = openApplication }: ApplicationFormProps) {
  return (
    <Form label="Job application" endpoint={formEndpoints.careers} hasFiles>
      <InputField id={`${id}-name`} label="Name" name="name" autoComplete="name" required />
      <InputField
        id={`${id}-email`}
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <Field id={`${id}-role`} label="Role">
        <Select id={`${id}-role`} name="role" options={roleOptions} defaultValue={role} />
      </Field>
      <InputField id={`${id}-link`} label="Link to your work" name="link" type="url" />
      <FileField
        id={`${id}-resume`}
        label="Resume"
        name="resume"
        types={[".pdf", ".doc", ".docx"]}
        typesLabel="PDF or Word"
        maxMegabytes={4}
        required
      />
      <TextareaField id={`${id}-why`} label="Why this role?" name="why" required />
      <SubmitButton tone="dark">Send application</SubmitButton>
    </Form>
  );
}
