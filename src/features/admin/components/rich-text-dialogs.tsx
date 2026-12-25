"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import { ImagePlusIcon, LinkIcon } from "lucide-react";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import { showToast } from "@/shared/components/toasts";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/shared/ui/field";
import { Input } from "@/shared/ui/input";
import { Spinner } from "@/shared/ui/spinner";
import { ToolButton } from "./rich-text-toolbar";
import { imageTypes, uploadImage } from "./upload-image";

/** Makes "example.com" a full address. Gives nothing if it can't be a link. */
function toAddress(text: string) {
  const address = text.trim();
  if (/^(https?:\/\/|mailto:)\S+$/i.test(address) || /^(\/(?!\/)|#)\S*$/.test(address))
    return address;
  if (/^[^\s@/:]+@[^\s@]+\.[a-z]{2,}$/i.test(address)) return `mailto:${address}`;
  return /^[^\s/:@]+\.[a-z]{2,}(\/\S*)?$/i.test(address) ? `https://${address}` : undefined;
}

type ToolDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  children: ReactNode;
};

/** The fields in here are not part of the form around the editor. */
function ToolDialog({ open, onClose, title, description, children }: ToolDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

/** Enter in a field does what the button does, and doesn't send the form. */
const onEnter = (act: () => void) => (event: KeyboardEvent) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  act();
};

function LinkForm({ editor, onClose }: { editor: Editor; onClose: () => void }) {
  const old: string = editor.getAttributes("link").href ?? "";
  const [address, setAddress] = useState(old);
  const [wrong, setWrong] = useState(false);

  function save() {
    const href = toAddress(address);
    if (!href) return setWrong(true);
    const chain = editor.chain().focus().extendMarkRange("link");
    if (editor.state.selection.empty && !old)
      chain
        .insertContent({
          type: "text",
          text: address.trim(),
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
    else chain.setLink({ href }).run();
    onClose();
  }

  function remove() {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    onClose();
  }

  return (
    <>
      <Field data-invalid={wrong || undefined}>
        <FieldLabel htmlFor="link-address">Address</FieldLabel>
        <Input
          id="link-address"
          value={address}
          placeholder="https://"
          aria-invalid={wrong || undefined}
          onChange={(event) => {
            setAddress(event.target.value);
            setWrong(false);
          }}
          onKeyDown={onEnter(save)}
        />
        {wrong ? (
          <FieldError>Enter an address, such as https://example.com or /work.</FieldError>
        ) : (
          <FieldDescription>For a page of this site: such as /work.</FieldDescription>
        )}
      </Field>
      <DialogFooter>
        {old && (
          <Button type="button" variant="ghost" onClick={remove}>
            Remove link
          </Button>
        )}
        <Button type="button" onClick={save}>
          Save link
        </Button>
      </DialogFooter>
    </>
  );
}

/** Client component: makes the selected text a link, or changes the link there. */
export function LinkTool({ editor }: { editor: Editor }) {
  const [open, setOpen] = useState(false);
  const isOn = useEditorState({ editor, selector: ({ editor }) => editor.isActive("link") });

  return (
    <>
      <ToolButton label="Link" icon={LinkIcon} isOn={isOn} onClick={() => setOpen(true)} />
      <ToolDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Link"
        description="Where the selected text leads."
      >
        <LinkForm editor={editor} onClose={() => setOpen(false)} />
      </ToolDialog>
    </>
  );
}

function ImageForm({ editor, onClose }: { editor: Editor; onClose: () => void }) {
  /** A picture that is selected in the text only gets a new description. */
  const old = editor.isActive("image") ? editor.getAttributes("image") : null;
  const [alt, setAlt] = useState<string>(old?.alt ?? "");
  const [file, setFile] = useState<File>();
  const [busy, setBusy] = useState(false);
  const [wrong, setWrong] = useState(false);

  async function save() {
    if (busy) return;
    if (old) {
      editor.chain().focus().updateAttributes("image", { alt: alt.trim() }).run();
      return onClose();
    }
    if (!file) return setWrong(true);
    setBusy(true);
    const { url, width, height, error } = await uploadImage(file);
    setBusy(false);
    if (!url) return showToast(error ?? "", { failed: true });
    editor.chain().focus().setImage({ src: url, alt: alt.trim(), width, height }).run();
    onClose();
  }

  return (
    <>
      {!old && (
        <Field data-invalid={wrong || undefined}>
          <FieldLabel htmlFor="text-picture">Picture</FieldLabel>
          <Input
            id="text-picture"
            type="file"
            accept={imageTypes}
            aria-invalid={wrong || undefined}
            onChange={(event) => {
              setFile(event.target.files?.[0]);
              setWrong(false);
            }}
          />
          {wrong ? (
            <FieldError>Choose a picture.</FieldError>
          ) : (
            <FieldDescription>JPG, PNG or WebP, up to 4 MB.</FieldDescription>
          )}
        </Field>
      )}
      <Field>
        <FieldLabel htmlFor="text-picture-alt">What the picture shows</FieldLabel>
        <Input
          id="text-picture-alt"
          value={alt}
          maxLength={200}
          onChange={(event) => setAlt(event.target.value)}
          onKeyDown={onEnter(save)}
        />
        <FieldDescription>For search engines and people who can’t see it.</FieldDescription>
      </Field>
      <DialogFooter>
        <Button type="button" disabled={busy} onClick={save}>
          {busy && <Spinner />}
          {old ? "Save description" : busy ? "Uploading…" : "Add picture"}
        </Button>
      </DialogFooter>
    </>
  );
}

/** Client component: adds a picture to the text, or describes the one that is selected. */
export function ImageTool({ editor }: { editor: Editor }) {
  const [open, setOpen] = useState(false);
  const isOn = useEditorState({ editor, selector: ({ editor }) => editor.isActive("image") });

  return (
    <>
      <ToolButton label="Picture" icon={ImagePlusIcon} isOn={isOn} onClick={() => setOpen(true)} />
      <ToolDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Picture"
        description="Goes where the cursor is in the text."
      >
        <ImageForm editor={editor} onClose={() => setOpen(false)} />
      </ToolDialog>
    </>
  );
}
