import type { ComponentProps, ReactNode } from "react";

/** With focus the border lights up inside a soft ring, instead of the outline of other elements. */
const control =
  "block w-full border border-field-line bg-field px-3.5 py-[11px] text-base/6 outline-3 outline-offset-0 outline-transparent transition-[border-color,outline-color] duration-200 hover:border-quiet focus-visible:border-field-focus focus-visible:outline-field-focus/35";

type FieldProps = {
  id: string;
  label: string;
  /** Takes the whole width of the form. */
  full?: boolean;
  /** Marks the label with a star. The field itself needs `required` too. */
  required?: boolean;
  children: ReactNode;
};

export function Field({ id, label, full = false, required = false, children }: FieldProps) {
  return (
    <div className={full ? "col-span-full" : undefined}>
      <label className="mb-2 block text-sm font-medium" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
    </div>
  );
}

type InputFieldProps = ComponentProps<"input"> & { id: string; label: string };

export function InputField({ id, label, ...props }: InputFieldProps) {
  return (
    <Field id={id} label={label} required={props.required}>
      <input id={id} className={`${control} h-12`} type="text" {...props} />
    </Field>
  );
}

type TextareaFieldProps = ComponentProps<"textarea"> & { id: string; label: string };

export function TextareaField({ id, label, ...props }: TextareaFieldProps) {
  return (
    <Field id={id} label={label} required={props.required} full>
      <textarea id={id} className={`${control} h-32 resize-y`} {...props} />
    </Field>
  );
}

type SelectProps = ComponentProps<"select"> & { options: string[] };

export function Select({ options, ...props }: SelectProps) {
  return (
    <select
      className={`${control} select h-12 appearance-none pr-10`}
      // The arrow keys move through the list, not down the page
      data-lenis-prevent-keyboard
      {...props}
    >
      {options.map((option) => (
        <option key={option} className="bg-white text-ink" value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
