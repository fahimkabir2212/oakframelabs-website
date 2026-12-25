import { Modal } from "@/shared/components/modal";
import type { Role } from "../data/roles";
import { ApplicationForm } from "./application-form";

/** The facts of a role at a glance, with the button that opens the application form. */
export function RoleOverview({ role }: { role: Role }) {
  const facts = [
    { label: "Team", value: role.team },
    { label: "Hours", value: role.hours },
    { label: "Location", value: role.location },
    { label: "Salary", value: role.salary },
  ].filter(({ value }) => value);

  return (
    <div className="flex flex-col border border-line-card bg-card p-6 sm:p-7">
      <h2 className="pb-4 text-title">Overview</h2>
      <dl>
        {facts.map(({ label, value }) => (
          <div key={label} className="flex justify-between gap-6 border-t border-line-card py-3 text-md">
            <dt className="text-quiet">{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <Modal
        buttonLabel="Apply for this role"
        buttonTone="dark"
        buttonClass="mt-4 justify-center"
        title="Apply for this role"
        subtitle={role.title}
      >
        <ApplicationForm id={`apply-${role.slug}`} role={role.title} />
      </Modal>
    </div>
  );
}
