import type { ComponentProps, ReactNode } from "react";

type FieldProps = {
  id: string;
  label: string;
  /** Takes the whole width of the form. */
  full?: boolean;
  children: ReactNode;
};

export function Field({ id, label, full = false, children }: FieldProps) {
  return (
    <div className={full ? "full" : undefined}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

type InputFieldProps = ComponentProps<"input"> & { id: string; label: string };

export function InputField({ id, label, ...props }: InputFieldProps) {
  return (
    <Field id={id} label={label}>
      <input id={id} type="text" {...props} />
    </Field>
  );
}

type TextareaFieldProps = ComponentProps<"textarea"> & { id: string; label: string };

export function TextareaField({ id, label, ...props }: TextareaFieldProps) {
  return (
    <Field id={id} label={label} full>
      <textarea id={id} {...props} />
    </Field>
  );
}

type SelectProps = ComponentProps<"select"> & { options: string[] };

export function Select({ options, ...props }: SelectProps) {
  return (
    <select {...props}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
