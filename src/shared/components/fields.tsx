import type { ComponentProps, ReactNode } from "react";

const control =
  "block w-full border border-field-line bg-field px-3.5 py-[11px] text-base/6";

type FieldProps = {
  id: string;
  label: string;
  /** Takes the whole width of the form. */
  full?: boolean;
  children: ReactNode;
};

export function Field({ id, label, full = false, children }: FieldProps) {
  return (
    <div className={full ? "col-span-full" : undefined}>
      <label className="mb-2 block text-sm font-medium" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}

type InputFieldProps = ComponentProps<"input"> & { id: string; label: string };

export function InputField({ id, label, ...props }: InputFieldProps) {
  return (
    <Field id={id} label={label}>
      <input id={id} className={`${control} h-12`} type="text" {...props} />
    </Field>
  );
}

type TextareaFieldProps = ComponentProps<"textarea"> & { id: string; label: string };

export function TextareaField({ id, label, ...props }: TextareaFieldProps) {
  return (
    <Field id={id} label={label} full>
      <textarea id={id} className={`${control} h-32 resize-y`} {...props} />
    </Field>
  );
}

type SelectProps = ComponentProps<"select"> & { options: string[] };

export function Select({ options, ...props }: SelectProps) {
  return (
    <select className={`${control} select-arrow h-12 appearance-none pr-10`} {...props}>
      {options.map((option) => (
        <option key={option} className="bg-white text-ink" value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
