"use client";

import { UserPlusIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { AdminForm } from "./admin-form";
import { InputField } from "./fields";

/** Client component: a button with a dialog to invite someone. Closing it empties the fields. */
export function AddMember() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UserPlusIcon />
          Add member
        </Button>
      </DialogTrigger>
      <DialogContent
        onInteractOutside={(event) => {
          // Closing a message is not closing the dialog
          if ((event.target as Element).closest("[data-sonner-toaster]")) event.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle>Add member</DialogTitle>
          <DialogDescription>
            We email them a generated password, which they change when they first sign in. After
            that they can see and change all of this panel, the same as you.
          </DialogDescription>
        </DialogHeader>
        <AdminForm
          label="Add member"
          endpoint="/api/admin/team"
          method="POST"
          onSaved={() => setOpen(false)}
          button="Send invitation"
        >
          <InputField id="member-name" label="Name" name="name" maxLength={120} required />
          <InputField
            id="member-email"
            label="Email"
            name="email"
            type="email"
            maxLength={254}
            required
          />
        </AdminForm>
      </DialogContent>
    </Dialog>
  );
}
