"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";
import { pictureHint, pictureShapes } from "@/shared/config/picture-shapes";
import { Button } from "@/shared/ui/button";
import { Field, FieldDescription, FieldError } from "@/shared/ui/field";
import { Spinner } from "@/shared/ui/spinner";
import { InputField } from "./fields";
import { imageTypes, uploadImage } from "./upload-image";

/**
 * Client component: uploads a picture as soon as it is chosen. The form only sends its
 * address, so nothing changes on the site before it is saved.
 */
type ImageFieldProps = { use: keyof typeof pictureShapes; url: string; alt: string };

export function ImageField({ use, url: savedUrl, alt }: ImageFieldProps) {
  const [url, setUrl] = useState(savedUrl);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  const input = useRef<HTMLInputElement>(null);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || busy) return;
    setProblem(undefined);
    setBusy(true);
    const answer = await uploadImage(file, use);
    setBusy(false);
    if (answer.url) setUrl(answer.url);
    else setProblem(answer.error);
  }

  return (
    <>
      <Field data-invalid={problem ? true : undefined} className="col-span-full gap-3">
        <input type="hidden" name="imageUrl" value={url} />
        <input
          ref={input}
          type="file"
          accept={imageTypes}
          aria-label="Picture"
          onChange={handleChange}
          hidden
        />
        <div
          className={`relative flex items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground ${pictureShapes[use].className} ${problem ? "border-destructive" : ""}`}
        >
          {url ? (
            <Image
              className="object-cover"
              src={url}
              alt="The picture as it is now"
              fill
              sizes="360px"
            />
          ) : (
            <ImageIcon className="size-8" aria-hidden="true" />
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            aria-describedby="picture-help"
            onClick={() => input.current?.click()}
          >
            {busy && <Spinner />}
            {busy ? "Uploading…" : url ? "Choose another" : "Choose a picture"}
          </Button>
          {url && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setUrl("");
                setProblem(undefined);
              }}
            >
              Remove
            </Button>
          )}
        </div>
        <div id="picture-help" className="flex flex-col gap-1.5">
          {problem && <FieldError>{problem}</FieldError>}
          <FieldDescription>{pictureHint(use)}</FieldDescription>
        </div>
      </Field>
      <InputField
        id="imageAlt"
        label="What the picture shows"
        name="imageAlt"
        defaultValue={alt}
        maxLength={200}
        full
      />
    </>
  );
}
