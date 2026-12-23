"use client";

import { useState, type ReactNode } from "react";
import type { Team } from "../data/roles";

type RoleFilterProps = {
  teams: Team[];
  /** Each role arrives already rendered on the server. */
  roles: { id: string; team: Team; content: ReactNode }[];
};

/** Client component: shows the roles of one team. */
export function RoleFilter({ teams, roles }: RoleFilterProps) {
  const [team, setTeam] = useState<Team | null>(null);

  return (
    <>
      <div className="section-head middle">
        <h2>Open roles</h2>
        <div className="filters" role="group" aria-label="Filter roles by team">
          {[null, ...teams].map((option) => (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={team === option}
              onClick={() => setTeam(option)}
            >
              {option ?? "All teams"}
            </button>
          ))}
        </div>
      </div>
      <div className="roles">
        {roles.map((role) => (
          <div key={role.id} hidden={team !== null && role.team !== team}>
            {role.content}
          </div>
        ))}
      </div>
    </>
  );
}
