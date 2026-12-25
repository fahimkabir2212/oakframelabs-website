"use client";

import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { useRef, useState, type ChangeEvent } from "react";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import { Spinner } from "@/shared/ui/spinner";
import { callApi } from "../call-api";
import { InputField } from "./fields";

/**
 * Client component: uploads a picture as soon as it is chosen. The form only sends its
 * address, so nothing changes on the site before it is saved.
 */
export function ImageField({ url: savedUrl, alt }: { url: string; alt: string }) {
  const [url, setUrl] = useState(savedUrl);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || busy) return;
    if (file.size > 4 * 1024 * 1024) {
      showToast("The picture is too large. The limit is 4 MB.", { failed: true });
      return;
    }
    const body = new FormData();
    body.set("image", file);
    setBusy(true);
    const answer = await callApi("/api/admin/images", "POST", body);
    setBusy(false);
    if (answer.url) setUrl(answer.url);
    else showToast(answer.error ?? "", { failed: true });
  }

  return (
    <>
      <div className="col-span-full flex flex-col gap-3">
        <input type="hidden" name="imageUrl" value={url} />
        <input
          ref={input}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          aria-label="Picture"
          onChange={handleChange}
          hidden
        />
        <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg border bg-muted text-muted-foreground">
          {url ? (
            <Image
              className="object-contain"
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
            onClick={() => input.current?.click()}
          >
            {busy && <Spinner />}
            {busy ? "Uploading…" : url ? "Choose another" : "Choose a picture"}
          </Button>
          {url && (
            <Button type="button" variant="ghost" onClick={() => setUrl("")}>
              Remove
            </Button>
          )}
        </div>
        <p className="text-muted-foreground">JPG, PNG or WebP, up to 4 MB.</p>
      </div>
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
