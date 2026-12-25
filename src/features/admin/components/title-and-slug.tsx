"use client";

import { useState } from "react";
import { toSlug } from "@/features/blog/data/post-body";
import { InputField } from "./fields";

type TitleAndSlugProps = { title?: string; slug?: string; /** Under the address. */ hint: string };

/** Client component: a title, and a web address that follows it until someone changes it. */
export function TitleAndSlug({ title: savedTitle = "", slug: savedSlug, hint }: TitleAndSlugProps) {
  const [title, setTitle] = useState(savedTitle);
  const [ownSlug, setOwnSlug] = useState(savedSlug);

  return (
    <>
      <InputField
        id="title"
        label="Title"
        name="title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={120}
        full
        required
      />
      <InputField
        id="slug"
        label="Web address"
        hint={hint}
        name="slug"
        value={ownSlug ?? toSlug(title)}
        onChange={(event) => setOwnSlug(event.target.value || undefined)}
        pattern="[a-z0-9]+(-[a-z0-9]+)*"
        title="Use only small letters, numbers and single dashes, such as my-post."
        maxLength={80}
        required
      />
    </>
  );
}
