"use client";

import { useState, type ComponentProps } from "react";
import { InputField } from "./fields";
import { EyeIcon } from "./icons";

type PasswordFieldProps = Omit<ComponentProps<typeof InputField>, "type" | "children">;

/** Client component: a password, with an eye to show what was typed. */
export function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <InputField
      {...props}
      type={visible ? "text" : "password"}
      autoCapitalize="none"
      spellCheck={false}
      end={
        <button
          className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center text-quiet -outline-offset-4 hover:text-ink"
          type="button"
          aria-label={`Show ${props.label.toLowerCase()}`}
          aria-pressed={visible}
          onClick={() => setVisible(!visible)}
        >
          <EyeIcon className="size-5" crossed={visible} />
        </button>
      }
    />
  );
}
