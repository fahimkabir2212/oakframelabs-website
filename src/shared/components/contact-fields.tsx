import { InputField } from "./fields";

/** Who is asking: the same fields in the contact form and the demo form. */
export function ContactFields({ id }: { /** Start of the field ids. */ id: string }) {
  return (
    <>
      <InputField id={`${id}-name`} label="Name" name="name" autoComplete="name" required />
      <InputField
        id={`${id}-email`}
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />
      <InputField
        id={`${id}-phone`}
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        // Digits, spaces and the usual signs, so that numbers from any country fit
        pattern="[0-9+\(\)\.\- ]{7,20}"
        title="A phone number, such as +1 555 010 0199"
        required
      />
      <InputField
        id={`${id}-company`}
        label="Company"
        name="company"
        autoComplete="organization"
      />
    </>
  );
}
