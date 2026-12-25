"use client";

import {
  ExternalLinkIcon,
  GlobeIcon,
  MoreHorizontalIcon,
  SaveIcon,
  Trash2Icon,
} from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { SendButton } from "./admin-form";
import { ConfirmDelete, type Removal } from "./confirm-delete";
import { DeleteButton } from "./delete-button";

type PostActionsProps = {
  /** Null for a new post, until it is first saved. */
  post: { id: string; slug: string; published: boolean } | null;
};

/** What the buttons and the menu both need to know. */
function readPost(post: PostActionsProps["post"]) {
  if (!post) return { id: "new", published: false };
  const { id, slug, published } = post;
  const removal: Removal = {
    label: "Delete",
    endpoint: `/api/admin/content/posts/${id}`,
    what: "this blog post",
    after: "/admin/content/posts",
  };
  return { id, published, href: published ? `/blog/${slug}` : `/admin/preview/${id}`, removal };
}

/**
 * The ids of the buttons in the form. Next.js keeps the page before in the document, hidden,
 * so they have to differ from post to post.
 */
const saveId = (id: string) => `save-${id}`;
const publishId = (id: string) => `publish-${id}`;

const publishLabel = (published: boolean) => (published ? "Unpublish" : "Publish");
const openLabel = (published: boolean) => (published ? "See on the site" : "Preview");

/**
 * Client component: the buttons of a post, on a card that floats at the bottom of the screen.
 * It has to be directly in the form, to float along all of it.
 */
export function PostButtons({ post }: PostActionsProps) {
  const { id, published, href, removal } = readPost(post);

  return (
    <div
      data-floating-actions
      className="sticky bottom-4 z-20 flex items-center gap-2 rounded-xl border bg-card p-3 shadow-lg"
    >
      {/* First, as this is also what Enter in a field does */}
      <SendButton id={saveId(id)}>
        <SaveIcon />
        Save
      </SendButton>
      {/* Saves too, whatever the switch says */}
      <SendButton
        id={publishId(id)}
        variant="outline"
        name="published"
        value={published ? "off" : "on"}
        data-done={published ? "The post is a draft again." : "The post is on the site."}
      >
        <GlobeIcon />
        {publishLabel(published)}
      </SendButton>
      {href && (
        <Button variant="outline" asChild>
          <a href={href} target="_blank">
            <ExternalLinkIcon />
            <span className="max-sm:sr-only">{openLabel(published)}</span>
          </a>
        </Button>
      )}
      {removal && (
        <div className="ml-auto">
          <DeleteButton {...removal} short />
        </div>
      )}
    </div>
  );
}

/** Client component: the same actions behind three dots, for the top of the page. */
export function PostMenu({ post }: PostActionsProps) {
  const { id, published, href, removal } = readPost(post);
  const [asking, setAsking] = useState(false);
  /** The button in the form to press once the menu has closed. */
  const pressed = useRef<string>(null);

  function handleClosed(event: Event) {
    const button = pressed.current && document.getElementById(pressed.current);
    pressed.current = null;
    if (!button) return;
    // The form may go to a field that is wrong, so the focus must not return to the dots
    event.preventDefault();
    button.click();
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Actions for this post">
            <MoreHorizontalIcon />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48" onCloseAutoFocus={handleClosed}>
          <DropdownMenuItem onSelect={() => (pressed.current = saveId(id))}>
            <SaveIcon />
            Save
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => (pressed.current = publishId(id))}>
            <GlobeIcon />
            {publishLabel(published)}
          </DropdownMenuItem>
          {href && (
            <DropdownMenuItem asChild>
              <a href={href} target="_blank">
                <ExternalLinkIcon />
                {openLabel(published)}
              </a>
            </DropdownMenuItem>
          )}
          {removal && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => setAsking(true)}>
                <Trash2Icon />
                {removal.label}
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {removal && <ConfirmDelete {...removal} open={asking} onOpenChange={setAsking} />}
    </>
  );
}
