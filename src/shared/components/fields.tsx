"use client";

import type { ComponentProps, ReactNode } from "react";
import { useProblem } from "./checked-form";

/**
 * With focus the border lights up inside a soft ring, instead of the outline of other
 * elements. Both are red while something is wrong with the field.
 */
const control =
  "block w-full border border-field-line bg-field px-3.5 py-[11px] text-base/6 outline-3 outline-offset-0 outline-transparent transition-[border-color,outline-color] duration-200 hover:border-quiet focus-visible:border-field-focus focus-visible:outline-field-focus/35 aria-invalid:border-danger aria-invalid:focus-visible:outline-danger/30";

/** Tells screen readers that a field is wrong, and where it says why. */
function useInvalid(id: string | undefined) {
  const problem = useProblem(id ?? "");
  return problem ? { "aria-invalid": true, "aria-describedby": `${id}-problem` } : {};
}

type FieldProps = {
  id: string;
  label: string;
  /** Takes the whole width of the form. */
  full?: boolean;
  /** Marks the label with a star. The field itself needs `required` too. */
  required?: boolean;
  /** What is wrong, if the field finds out by itself. Otherwise the form says it. */
  problem?: string;
  children: ReactNode;
};

/** Client component, as all fields here: shows what is wrong under the field. */
export function Field({ id, label, full = false, required, problem, children }: FieldProps) {
  const found = useProblem(id);
  const text = problem || found;

  return (
    <div className={full ? "col-span-full" : undefined}>
      <label className="mb-2 block text-sm font-medium" htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {text && (
        <p className="mt-1.5 max-w-none text-sm font-medium text-danger" id={`${id}-problem`}>
          {text}
        </p>
      )}
    </div>
  );
}

type InputFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  /** Lies over the right end of the input, such as a button. */
  end?: ReactNode;
};

export function InputField({ id, label, end, ...props }: InputFieldProps) {
  return (
    <Field id={id} label={label} required={props.required}>
      <div className="relative">
        <input
          id={id}
          className={`${control} h-12 ${end ? "pr-12" : ""}`}
          type="text"
          {...useInvalid(id)}
          {...props}
        />
        {end}
      </div>
    </Field>
  );
}

type TextareaFieldProps = ComponentProps<"textarea"> & {
  id: string;
  label: string;
};

export function TextareaField({ id, label, ...props }: TextareaFieldProps) {
  return (
    <Field id={id} label={label} required={props.required} full>
      <textarea id={id} className={`${control} h-32 resize-y`} {...useInvalid(id)} {...props} />
    </Field>
  );
}

type SelectProps = ComponentProps<"select"> & {
  /** With a label where the form sends something else than it shows. */
  options: (string | { value: string; label: string })[];
};

export function Select({ options, ...props }: SelectProps) {
  return (
    <select
      className={`${control} select h-12 appearance-none pr-10`}
      // The arrow keys move through the list, not down the page
      data-lenis-prevent-keyboard
      {...useInvalid(props.id)}
      {...props}
    >
      {options.map((option) => {
        const { value, label } =
          typeof option === "string" ? { value: option, label: option } : option;
        return (
          <option key={value} className="bg-white text-ink" value={value}>
            {label}
          </option>
        );
      })}
    </select>
  );
}
