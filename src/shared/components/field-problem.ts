type FormField = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** Fields that people fill in, not buttons or hidden ones. */
export const isField = (element: Element): element is FormField =>
  element.matches("input:not([type=hidden]), textarea, select") && element.id !== "";

/** As strict as the check on the server, which wants a dot after the @. */
const emailShape = /^(?!\.)(?!.*\.\.)[a-z0-9_'+\-.]*[a-z0-9_+-]@([a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/i;

/**
 * Says what is wrong with a field, from its own attributes: required, type, pattern (with
 * the message in title), minLength and min. The server has the same rules. data-repeats is
 * the name of the field that has to be filled in the same way.
 */
export function fieldProblem(field: FormField) {
  // Read-only fields can't be put right
  if (!field.willValidate) return undefined;
  const { validity, type } = field;
  // Not by type, which changes while a password is shown
  const isPassword = field.autocomplete.includes("password");
  const value = isPassword ? field.value : field.value.trim();

  // Before the empty check: a number field with letters in it has no value
  if (validity.badInput) return "Enter a number.";
  if (!value) {
    if (!field.required) return undefined;
    return type === "file" ? "Choose a file." : "This field is required.";
  }
  if (validity.customError) return field.validationMessage;
  if (type === "email" && !emailShape.test(value))
    return "Enter a valid email address, such as name@example.com.";
  if (type === "url" && (validity.typeMismatch || !/^https?:\/\//i.test(value)))
    return "Enter the full address, such as https://example.com.";
  if (validity.patternMismatch) return field.title;
  const repeated = field.dataset.repeats && field.form?.elements.namedItem(field.dataset.repeats);
  if (repeated instanceof HTMLInputElement && repeated.value !== value)
    return "The passwords are not the same.";
  if (field instanceof HTMLInputElement) {
    // validity.tooShort only knows what was typed, not what a password manager filled in
    if (field.minLength > value.length) return `Use at least ${field.minLength} characters.`;
    if (validity.rangeUnderflow) return `Enter ${field.min} or more.`;
    if (validity.stepMismatch) return "Enter a whole number.";
  }
  return validity.valid ? undefined : field.validationMessage;
}
