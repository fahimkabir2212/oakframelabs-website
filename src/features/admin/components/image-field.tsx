"use client";

import Image from "next/image";
import { useState, type ChangeEvent } from "react";
import { showToast } from "@/shared/components/toasts";
import { callApi } from "../call-api";
import { actionClass, ActionButton } from "./action-button";

/**
 * Client component: uploads a picture as soon as it is chosen. The form only sends its
 * address, so nothing changes on the site before it is saved.
 */
export function ImageField({ url: savedUrl }: { url: string }) {
  const [url, setUrl] = useState(savedUrl);
  const [busy, setBusy] = useState(false);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || busy) return;
    if (file.size > 4 * 1024 * 1024) {
      showToast("The picture is too large. The limit is 4 MB.", {
        failed: true,
      });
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
    <fieldset className="col-span-full flex flex-col gap-3">
      <legend className="mb-2 text-sm font-medium">Picture</legend>
      <input type="hidden" name="imageUrl" value={url} />
      {url && (
        <div className="relative h-48 w-full max-w-[360px] bg-hairline">
          <Image
            className="object-contain"
            src={url}
            alt="The picture as it is now"
            fill
            sizes="360px"
          />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <label
          className={`${actionClass("quiet")} relative outline-offset-3 outline-focus has-focus-visible:outline-2`}
        >
          {busy ? "Uploading…" : url ? "Choose another" : "Choose a picture"}
          <input
            className="absolute inset-0 cursor-pointer opacity-0"
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            onChange={handleChange}
          />
        </label>
        {url && (
          <ActionButton tone="quiet" onClick={() => setUrl("")}>
            Remove
          </ActionButton>
        )}
      </div>
      <p className="max-w-none text-sm text-quiet">JPG, PNG or WebP, up to 4 MB.</p>
    </fieldset>
  );
}
