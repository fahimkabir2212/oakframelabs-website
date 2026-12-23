import { SubmitButton } from "@/shared/components/button";
import { Field, InputField, TextareaField } from "@/shared/components/fields";
import { Form } from "@/shared/components/form";
import { formEndpoints } from "@/shared/config/forms";
import { openApplication, roles } from "../data/roles";
import { RoleSelect } from "./chosen-role";

const roleOptions = [...roles.map((role) => role.title), openApplication];

export function ApplicationForm() {
  return (
    <Form label="Job application" endpoint={formEndpoints.careers}>
      <InputField id="apply-name" label="Name" name="name" autoComplete="name" required />
      <InputField
        id="apply-email"
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <Field id="apply-role" label="Role">
        <RoleSelect id="apply-role" name="role" options={roleOptions} />
      </Field>
      <InputField id="apply-link" label="Link to your work" name="link" type="url" />
      <TextareaField id="apply-why" label="Why this role?" name="why" required />
      <SubmitButton tone="dark">Send application</SubmitButton>
    </Form>
  );
}
