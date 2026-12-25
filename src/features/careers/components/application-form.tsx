import { SubmitButton } from "@/shared/components/submit-button";
import { Field, InputField, Select, TextareaField } from "@/shared/components/fields";
import { FileField } from "@/shared/components/file-field";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { openApplication } from "../data/roles";
import { getRoles } from "../server/get-roles";

type ApplicationFormProps = {
  /**
   * Start of the field ids. Different on every page, because Next.js keeps the
   * pages a visitor came from in the document.
   */
  id: string;
  /** The role that is chosen at first. */
  role?: string;
};

export async function ApplicationForm({ id, role = openApplication }: ApplicationFormProps) {
  const titles = (await getRoles()).map(({ title }) => title);
  // A set, because the chosen role can be so new that the list doesn’t have it yet
  const roleOptions = [...new Set([...titles, role, openApplication])];

  return (
    <Form label="Job application" endpoint={formEndpoints.careers}>
      <InputField
        id={`${id}-name`}
        label="Name"
        name="name"
        autoComplete="name"
        maxLength={120}
        required
      />
      <InputField
        id={`${id}-email`}
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        maxLength={254}
        required
      />
      <Field id={`${id}-role`} label="Role">
        <Select id={`${id}-role`} name="role" options={roleOptions} defaultValue={role} />
      </Field>
      <InputField
        id={`${id}-link`}
        label="Link to your work"
        name="link"
        type="url"
        maxLength={500}
      />
      <FileField
        id={`${id}-resume`}
        label="Resume"
        name="resume"
        types={[".pdf", ".doc", ".docx"]}
        typesLabel="PDF or Word"
        maxMegabytes={4}
        required
      />
      <TextareaField id={`${id}-why`} label="Why this role?" name="why" maxLength={5000} required />
      <SubmitButton tone="dark">Send application</SubmitButton>
    </Form>
  );
}
