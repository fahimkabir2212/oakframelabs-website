import type { ComponentProps } from "react";
import { InputField, TextareaField } from "@/shared/components/fields";

/** A box to tick. */
export function Checkbox({ label, ...props }: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-md">
      <input className="size-5 cursor-pointer accent-blue" type="checkbox" {...props} />
      {label}
    </label>
  );
}

/** Several short texts, one on each line. */
export function ListField({
  id,
  name,
  label,
  items = [],
}: {
  id: string;
  name: string;
  label: string;
  items?: string[];
}) {
  return (
    <TextareaField
      id={id}
      name={name}
      label={`${label} (one on each line)`}
      defaultValue={items.join("\n")}
    />
  );
}

/** The last part of a web address, such as "my-project". */
export function SlugField({ id, value }: { id: string; value?: string }) {
  return (
    <InputField
      id={id}
      label="Web address, such as my-project"
      name="slug"
      defaultValue={value}
      pattern="[a-z0-9]+(-[a-z0-9]+)*"
      title="Use only small letters, numbers and single dashes, such as my-project."
      maxLength={80}
      required
    />
  );
}

export function PositionField({ id, value = 0 }: { id: string; value?: number }) {
  return (
    <InputField
      id={id}
      label="Order (lowest first)"
      name="position"
      type="number"
      min={0}
      defaultValue={value}
      required
    />
  );
}

/** The options of a select, from an object with a label for each value. */
export const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));
