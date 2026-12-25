"use client";

import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useRef } from "react";
import { plainText, type BodyNode } from "@/features/blog/data/post-body";
import { Labelled, useInvalid } from "./fields";
import { RichTextToolbar } from "./rich-text-toolbar";

type RichTextFieldProps = { id: string; name: string; label: string; value: BodyNode | null };

/** What the blog can show. The same parts are in features/blog/data/post-body.ts. */
const extensions = [
  StarterKit.configure({
    heading: { levels: [2, 3] },
    underline: false,
    link: false,
  }),
  // What is typed after a link is not part of it
  Link.extend({ inclusive: false }).configure({ openOnClick: false, defaultProtocol: "https" }),
  Image,
];

const toValue = (body: BodyNode) => (plainText(body).trim() ? JSON.stringify(body) : "");

/** Writes the value the way typing does, so that the form around it notices. */
function setValue(field: HTMLTextAreaElement, value: string) {
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(field, value);
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

/**
 * Client component: an editor for text with headings, lists, links and pictures. The form
 * sends what is in the hidden field, as JSON.
 */
export function RichTextField({ id, name, label, value }: RichTextFieldProps) {
  const field = useRef<HTMLTextAreaElement>(null);
  const invalid = useInvalid(id);
  const editor = useEditor({
    extensions,
    content: value,
    // The server can't render it
    immediatelyRender: false,
    editorProps: {
      // Keeps the line that is being written above the floating buttons
      scrollThreshold: { top: 60, right: 0, bottom: 110, left: 0 },
      scrollMargin: { top: 70, right: 0, bottom: 120, left: 0 },
      attributes: {
        class: "post-text min-h-80 px-4 py-4 outline-none sm:px-5",
        role: "textbox",
        "aria-label": label,
        "aria-multiline": "true",
      },
      // Pictures from other places would break sooner or later. They have to be uploaded
      transformPastedHTML: (html) => html.replace(/<img\b[^>]*>/gi, ""),
    },
    onUpdate: ({ editor }) => {
      if (field.current) setValue(field.current, toValue(editor.getJSON() as BodyNode));
    },
  });

  return (
    <Labelled id={id} label={label} required full>
      <div className="relative rounded-lg border border-input bg-background transition-colors focus-within:border-ring has-aria-invalid:border-destructive">
        <textarea
          ref={field}
          id={id}
          className="pointer-events-none absolute inset-0 -z-1 size-full opacity-0"
          name={name}
          defaultValue={value ? toValue(value) : ""}
          tabIndex={-1}
          aria-hidden="true"
          onFocus={() => editor?.commands.focus()}
          required
          {...invalid}
        />
        {editor && <RichTextToolbar editor={editor} />}
        <EditorContent editor={editor} />
        {!editor && <div className="min-h-91" />}
      </div>
    </Labelled>
  );
}
