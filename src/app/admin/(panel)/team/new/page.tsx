import Link from "next/link";
import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { InputField } from "@/shared/components/fields";

export default function Page() {
  return (
    <AdminGate>
      <Link className="text-sm font-medium underline underline-offset-4" href="/admin/team">
        Team
      </Link>
      <h1 className="mt-3 text-h2">Add member</h1>
      <p className="mt-2 mb-7 text-md text-quiet">
        We email them a generated password, which they change when they first sign in. After that
        they can see and change all of this panel, the same as you.
      </p>
      <section className="max-w-[760px] border border-line-card bg-card p-5 sm:p-7">
        <AdminForm
          label="Add member"
          endpoint="/api/admin/team"
          method="POST"
          after="/admin/team"
          button="Send invitation"
        >
          <InputField id="member-name" label="Name" name="name" maxLength={120} required />
          <InputField
            id="member-email"
            label="Email"
            name="email"
            type="email"
            maxLength={254}
            required
          />
        </AdminForm>
      </section>
    </AdminGate>
  );
}
