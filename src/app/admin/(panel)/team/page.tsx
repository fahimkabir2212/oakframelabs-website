import Link from "next/link";
import { actionClass } from "@/features/admin/components/action-button";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { Badge } from "@/features/admin/components/badge";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { InviteAgain } from "@/features/admin/components/invite-again";
import { LocalTime } from "@/features/admin/components/local-time";
import { listTeam } from "@/features/admin/server/team";

async function Members() {
  const members = await listTeam();

  return (
    <ul className="border border-line-card bg-card">
      {members.map(({ id, name, email, lastLoginAt, isMe, invitation }) => (
        <li
          key={id}
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-line-card px-5 py-3.5 last:border-0"
        >
          <div className="min-w-0">
            <p className="flex max-w-none items-center gap-2.5 text-md font-medium">
              <span className="truncate">{name}</span>
              {isMe && <Badge label="You" />}
              {invitation === "open" && <Badge label="Invited" strong />}
              {invitation === "expired" && <Badge label="Invitation expired" />}
            </p>
            <p className="max-w-none truncate text-sm text-quiet">{email}</p>
            {lastLoginAt && (
              <p className="max-w-none text-xs text-quiet">
                Last sign-in: <LocalTime iso={lastLoginAt.toISOString()} />
              </p>
            )}
          </div>
          {!isMe && (
            <div className="flex flex-wrap gap-3">
              {invitation && <InviteAgain id={id} />}
              <DeleteButton
                label="Remove"
                endpoint={`/api/admin/team/${id}`}
                what={`${name} from the team`}
                after="/admin/team"
              />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <AdminGate>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-h2">Team</h1>
          <p className="text-md text-quiet">Everyone here can see and change all of this panel.</p>
        </div>
        <Link className={actionClass()} href="/admin/team/new">
          Add member
        </Link>
      </div>
      <Members />
    </AdminGate>
  );
}
