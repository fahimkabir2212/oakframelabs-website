"use client";

import { useState, type ReactNode } from "react";
import { Reveal } from "@/shared/components/reveal";

type RoleFilterProps = {
  teams: string[];
  /** Each role arrives already rendered on the server. */
  roles: { id: string; team: string; content: ReactNode }[];
};

/** Client component: shows the roles of one team. */
export function RoleFilter({ teams, roles }: RoleFilterProps) {
  const [team, setTeam] = useState<string | null>(null);

  return (
    <>
      <Reveal className="flex flex-wrap items-center justify-between gap-x-16 gap-y-3">
        <h2>Open roles</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter roles by team">
          {[null, ...teams].map((option) => (
            <button
              key={option ?? "all"}
              className="h-11 cursor-pointer rounded-[22px] border border-edge px-[18px] text-md/[normal] font-medium hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-mist"
              type="button"
              aria-pressed={team === option}
              onClick={() => setTeam(option)}
            >
              {option ?? "All teams"}
            </button>
          ))}
        </div>
      </Reveal>
      <Reveal className="border-b border-line-light">
        {roles.length === 0 && (
          <p className="border-t border-line-light py-6 text-quiet">
            There are no open roles right now. You can send an open application below.
          </p>
        )}
        {roles.map((role) => (
          <div key={role.id} hidden={team !== null && role.team !== team}>
            {role.content}
          </div>
        ))}
      </Reveal>
    </>
  );
}
