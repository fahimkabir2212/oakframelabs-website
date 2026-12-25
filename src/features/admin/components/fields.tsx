"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState, type ComponentProps, type ReactNode } from "react";
import { useProblem } from "@/shared/components/checked-form";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/shared/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";

type Common = {
  id: string;
  label: string;
  /** Only for screen readers, where it is clear without. */
  hideLabel?: boolean;
  /** A line of help under the field. */
  hint?: string;
  /** Takes the whole width of the form. */
  full?: boolean;
};

/** Tells screen readers that a field is wrong, and where it says why. */
export function useInvalid(id: string) {
  const problem = useProblem(id);
  return problem ? { "aria-invalid": true, "aria-describedby": `${id}-problem` } : {};
}

/** A label with its field, and under it what is wrong or else the hint. */
export function Labelled({
  id,
  label,
  hideLabel,
  hint,
  full,
  required,
  children,
}: Common & { required?: boolean; children: ReactNode }) {
  const problem = useProblem(id);

  return (
    <Field data-invalid={problem ? true : undefined} className={full ? "col-span-full" : undefined}>
      <FieldLabel htmlFor={id} className={hideLabel ? "sr-only" : undefined}>
        {label}
        {required && <span aria-hidden="true">*</span>}
      </FieldLabel>
      {children}
      {problem ? (
        <FieldError id={`${id}-problem`}>{problem}</FieldError>
      ) : (
        hint && <FieldDescription>{hint}</FieldDescription>
      )}
    </Field>
  );
}

export function InputField({
  id,
  label,
  hideLabel,
  hint,
  full,
  ...props
}: Common & Omit<ComponentProps<"input">, "id">) {
  return (
    <Labelled
      id={id}
      label={label}
      hideLabel={hideLabel}
      hint={hint}
      full={full}
      required={props.required}
    >
      <Input id={id} {...useInvalid(id)} {...props} />
    </Labelled>
  );
}

/** A password, with an eye to show what was typed. */
export function PasswordField({
  id,
  label,
  ...props
}: Common & Omit<ComponentProps<"input">, "id" | "type">) {
  const [visible, setVisible] = useState(false);

  return (
    <Labelled id={id} label={label} required={props.required}>
      <InputGroup>
        <InputGroupInput
          id={id}
          type={visible ? "text" : "password"}
          autoCapitalize="none"
          spellCheck={false}
          {...useInvalid(id)}
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            aria-label={`Show ${label.toLowerCase()}`}
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            {visible ? <EyeOffIcon /> : <EyeIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </Labelled>
  );
}

export function TextareaField({
  id,
  label,
  hint,
  ...props
}: Common & Omit<ComponentProps<"textarea">, "id">) {
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required} full>
      <Textarea id={id} className="min-h-24" {...useInvalid(id)} {...props} />
    </Labelled>
  );
}

type SelectFieldProps = Common & {
  name: string;
  /** The label of each value. */
  options: Record<string, string>;
  /** Without one it starts at the first option. */
  defaultValue?: string;
  onChange?: (value: string) => void;
};

export function SelectField({
  id,
  label,
  hideLabel,
  hint,
  full,
  name,
  options,
  defaultValue,
  onChange,
}: SelectFieldProps) {
  const [value, setValue] = useState(defaultValue ?? Object.keys(options)[0]);

  function handleChange(chosen: string) {
    setValue(chosen);
    onChange?.(chosen);
  }

  return (
    <Labelled id={id} label={label} hideLabel={hideLabel} hint={hint} full={full}>
      <Select name={name} value={value} onValueChange={handleChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue>{options[value]}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {Object.entries(options).map(([option, text]) => (
            <SelectItem key={option} value={option}>
              {text}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Labelled>
  );
}

/** Something that is on or off. */
export function SwitchField({
  id,
  label,
  hint,
  ...props
}: Common & Pick<ComponentProps<typeof Switch>, "name" | "defaultChecked">) {
  return (
    <Field orientation="horizontal" className="col-span-full items-start justify-between">
      <div className="flex flex-col gap-1">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {hint && <FieldDescription>{hint}</FieldDescription>}
      </div>
      <Switch id={id} {...props} />
    </Field>
  );
}
