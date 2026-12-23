"use client";

import { createContext, use, useState, type ReactNode } from "react";
import { ButtonLink } from "@/shared/components/button";
import { Select } from "@/shared/components/fields";

const ChosenRoleContext = createContext<{
  role: string;
  setRole: (role: string) => void;
} | null>(null);

function useChosenRole() {
  const value = use(ChosenRoleContext);
  if (!value) throw new Error("useChosenRole needs a ChosenRoleProvider above it");
  return value;
}

/** Shares the chosen role between the "Apply for this role" buttons and the form. */
export function ChosenRoleProvider({
  initialRole,
  children,
}: {
  initialRole: string;
  children: ReactNode;
}) {
  const [role, setRole] = useState(initialRole);

  return <ChosenRoleContext value={{ role, setRole }}>{children}</ChosenRoleContext>;
}

export function ApplyButton({ role }: { role: string }) {
  const { setRole } = useChosenRole();

  return (
    <ButtonLink href="#apply" tone="dark" onClick={() => setRole(role)}>
      Apply for this role
    </ButtonLink>
  );
}

export function RoleSelect({ id, name, options }: { id: string; name: string; options: string[] }) {
  const { role, setRole } = useChosenRole();

  return (
    <Select
      id={id}
      name={name}
      options={options}
      value={role}
      onChange={(event) => setRole(event.target.value)}
    />
  );
}
