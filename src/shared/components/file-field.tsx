"use client";

import { useState, type ChangeEvent } from "react";
import { useProblem } from "./checked-form";
import { Field } from "./fields";
import { UploadIcon } from "./icons";

type FileFieldProps = {
  id: string;
  label: string;
  name: string;
  /** Endings of the files to accept, such as ".pdf". */
  types: string[];
  /** The types in words, such as "PDF or Word". */
  typesLabel: string;
  maxMegabytes: number;
  required?: boolean;
};

function sizeLabel(bytes: number) {
  const megabytes = bytes / 1024 / 1024;
  return megabytes < 0.1 ? `${Math.ceil(bytes / 1024)} KB` : `${megabytes.toFixed(1)} MB`;
}

/**
 * Client component: a file to choose or drop. Shows the chosen file, and keeps the
 * form from being sent with a file of the wrong type or size. The browser's own file
 * input lies invisibly over the box, so clicks, drops and the keyboard all reach it.
 */
export function FileField({
  id,
  label,
  name,
  types,
  typesLabel,
  maxMegabytes,
  required,
}: FileFieldProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const missing = useProblem(id);
  const problem = error || missing;
  const rules = `${typesLabel}, up to ${maxMegabytes} MB`;

  function check(chosen: File | null) {
    if (!chosen) return "";
    const rightType = types.some((type) => chosen.name.toLowerCase().endsWith(type));
    if (!rightType) return `This file can’t be used. Choose a ${typesLabel} file.`;
    if (chosen.size > maxMegabytes * 1024 * 1024)
      return `This file is too large. The limit is ${maxMegabytes} MB.`;
    return "";
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const chosen = event.target.files?.[0] ?? null;
    const problem = check(chosen);
    event.target.setCustomValidity(problem);
    setFile(chosen);
    setError(problem);
  }

  return (
    <Field id={id} label={label} required={required} problem={problem} full>
      <div
        className={`relative flex items-center gap-4 border bg-field px-3.5 py-4 outline-3 outline-offset-0 outline-transparent transition-[border-color,outline-color] duration-200 hover:border-quiet has-focus-visible:border-field-focus has-focus-visible:outline-field-focus/35 has-aria-invalid:border-danger has-aria-invalid:has-focus-visible:outline-danger/30 ${
          dragging ? "border-field-focus outline-field-focus/35" : "border-field-line"
        } ${file ? "" : "border-dashed"}`}
      >
        <UploadIcon className="size-6 shrink-0 text-quiet" />
        <div className="min-w-0 flex-1 text-md">
          <p className="max-w-none truncate font-medium">
            {file ? file.name : "Choose a file or drop it here"}
          </p>
          <p className="max-w-none text-sm text-quiet" id={`${id}-hint`}>
            {file ? sizeLabel(file.size) : rules}
          </p>
        </div>
        {file && <span className="text-sm font-medium underline underline-offset-4">Change</span>}
        <input
          id={id}
          className="absolute inset-0 size-full cursor-pointer opacity-0 file:cursor-pointer"
          type="file"
          name={name}
          accept={types.join(",")}
          required={required}
          aria-describedby={problem ? `${id}-problem ${id}-hint` : `${id}-hint`}
          aria-invalid={problem ? true : undefined}
          onChange={handleChange}
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={() => setDragging(false)}
        />
      </div>
    </Field>
  );
}
