import { ArrowIcon } from "@/shared/components/icons";
import type { Role } from "../data/roles";
import { ApplyButton } from "./chosen-role";

function RoleList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-2 text-ink">{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item} className="mb-2 text-md">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RoleDetails({ role, open }: { role: Role; open: boolean }) {
  return (
    <details className="group/role border-t border-line-light" open={open}>
      <summary className="group/summary grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_24px] items-center gap-x-4 py-[18px] text-sm text-quiet-light md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_24px] md:gap-x-6 md:py-6 md:text-md [&::-webkit-details-marker]:hidden">
        <h3 className="text-lg/7 text-ink decoration-1 underline-offset-[5px] group-hover/summary:underline md:text-xl/7">
          {role.title}
        </h3>
        <span className="col-start-1 md:col-start-auto">{role.team}</span>
        <span className="col-start-1 md:col-start-auto">{role.hours}</span>
        <span className="col-start-1 md:col-start-auto">{role.location}</span>
        <ArrowIcon className="col-start-2 row-start-1 size-4 justify-self-end text-blue transition-transform duration-200 ease-[ease] group-open/role:rotate-90 md:col-start-auto md:row-start-auto" />
      </summary>
      <div className="flex flex-col gap-6 pb-7 text-quiet-light">
        <p>{role.summary}</p>
        <div className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
          <RoleList title="What you’ll do" items={role.duties} />
          <RoleList title="What you’ll bring" items={role.requirements} />
        </div>
        <ApplyButton role={role.title} />
      </div>
    </details>
  );
}
