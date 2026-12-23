import { ArrowIcon } from "@/shared/components/icons";
import type { Role } from "../data/roles";
import { ApplyButton } from "./chosen-role";

function RoleList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function RoleDetails({ role, open }: { role: Role; open: boolean }) {
  return (
    <details className="role" open={open}>
      <summary>
        <h3>{role.title}</h3>
        <span>{role.team}</span>
        <span>{role.hours}</span>
        <span>{role.location}</span>
        <ArrowIcon />
      </summary>
      <div className="role-body">
        <p>{role.summary}</p>
        <div className="role-lists">
          <RoleList title="What you’ll do" items={role.duties} />
          <RoleList title="What you’ll bring" items={role.requirements} />
        </div>
        <ApplyButton role={role.title} />
      </div>
    </details>
  );
}
