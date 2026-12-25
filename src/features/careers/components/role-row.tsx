import Link from "next/link";
import { ArrowIcon } from "@/shared/components/icons";
import type { Role } from "../data/roles";

/** One role in the list of open roles. Opens the page of that role. */
export function RoleRow({ role }: { role: Role }) {
  return (
    <Link
      className="group/role grid grid-cols-[minmax(0,1fr)_24px] items-center gap-x-4 border-t border-line-light py-[18px] text-sm text-quiet-light md:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))_24px] md:gap-x-6 md:py-6 md:text-md"
      href={`/careers/${role.slug}`}
    >
      <h3 className="text-lg/7 text-ink decoration-1 underline-offset-[5px] group-hover/role:underline md:text-xl/7">
        {role.title}
      </h3>
      <span className="col-start-1 md:col-start-auto">{role.team}</span>
      <span className="col-start-1 md:col-start-auto">{role.hours}</span>
      <span className="col-start-1 md:col-start-auto">{role.location}</span>
      <ArrowIcon className="col-start-2 row-start-1 size-4 justify-self-end text-blue transition-transform duration-250 ease-[ease] group-hover/role:translate-x-0.5 group-hover/role:-translate-y-0.5 md:col-start-auto md:row-start-auto" />
    </Link>
  );
}
