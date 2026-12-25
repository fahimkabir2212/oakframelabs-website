import { AddMember } from "@/features/admin/components/add-member";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DataTable, type Column } from "@/features/admin/components/data-table";
import { LocalTime } from "@/features/admin/components/local-time";
import { PageTitle } from "@/features/admin/components/page-title";
import { RowMenu } from "@/features/admin/components/row-menu";
import { StatusBadge } from "@/features/admin/components/status-badge";
import { listTeam } from "@/features/admin/server/team";
import { Badge } from "@/shared/ui/badge";

type Member = Awaited<ReturnType<typeof listTeam>>[number];

function MemberStatus({ invitation }: Pick<Member, "invitation">) {
  if (invitation === "open") return <StatusBadge label="Invited" tone="active" />;
  if (invitation === "expired") return <StatusBadge label="Invitation expired" tone="off" />;
  return <StatusBadge label="Joined" tone="good" />;
}

const columns: Column<Member>[] = [
  {
    title: "Name",
    cell: ({ name, email, isMe }) => (
      <div className="max-w-36 sm:max-w-72">
        <span className="flex items-center gap-2 font-medium">
          <span className="truncate">{name}</span>
          {isMe && <Badge variant="secondary">You</Badge>}
        </span>
        <span className="block truncate text-muted-foreground">{email}</span>
      </div>
    ),
  },
  { title: "Status", cell: ({ invitation }) => <MemberStatus invitation={invitation} /> },
  {
    title: "Last sign-in",
    className: "max-md:hidden",
    cell: ({ lastLoginAt }) => (
      <span className="text-muted-foreground">
        {lastLoginAt ? <LocalTime iso={lastLoginAt.toISOString()} /> : "Not yet"}
      </span>
    ),
  },
  {
    title: "Actions",
    hideTitle: true,
    className: "w-0 text-right",
    cell: ({ id, name, isMe, invitation }) =>
      !isMe && (
        <RowMenu
          name={name}
          action={
            invitation
              ? { label: "Invite again", endpoint: `/api/admin/team/${id}/invitation` }
              : undefined
          }
          removal={{
            label: "Remove",
            endpoint: `/api/admin/team/${id}`,
            what: `${name} from the team`,
          }}
        />
      ),
  },
];

async function Team() {
  return (
    <div className="flex flex-col gap-4">
      <PageTitle title="Team" text="Everyone here can see and change all of this panel.">
        <AddMember />
      </PageTitle>
      <DataTable label="Team" columns={columns} rows={await listTeam()} empty="Nobody yet." />
    </div>
  );
}

export default function Page() {
  return (
    <AdminGate>
      <Team />
    </AdminGate>
  );
}
