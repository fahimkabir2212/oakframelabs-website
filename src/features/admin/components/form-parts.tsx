import type { ReactNode } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { InputField, TextareaField } from "./fields";

/** The two columns of a form: the texts, and beside them the settings. */
export function FormColumns({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
      <div className="flex min-w-0 flex-col gap-6">{side}</div>
    </div>
  );
}

type FormSectionProps = { title: string; description?: string; children: ReactNode };

export function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <Card className="@container">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-5 @md:grid-cols-2">{children}</CardContent>
    </Card>
  );
}

type ListFieldProps = { id: string; name: string; label: string; items?: string[] };

/** Several short texts, one on each line. */
export function ListField({ id, name, label, items = [] }: ListFieldProps) {
  return (
    <TextareaField
      id={id}
      name={name}
      label={label}
      hint="One on each line."
      defaultValue={items.join("\n")}
    />
  );
}

/** The last part of a web address, such as "my-project". */
export function SlugField({ id, value }: { id: string; value?: string }) {
  return (
    <InputField
      id={id}
      label="Web address"
      hint="Such as my-project."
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
      label="Order"
      hint="The lowest number comes first."
      name="position"
      type="number"
      min={0}
      defaultValue={value}
      full
      required
    />
  );
}
