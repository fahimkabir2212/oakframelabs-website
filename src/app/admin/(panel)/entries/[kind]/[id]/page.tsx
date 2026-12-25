import Link from "next/link";
import { notFound } from "next/navigation";
import { actionClass } from "@/features/admin/components/action-button";
import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { toOptions } from "@/features/admin/components/form-parts";
import { LocalTime } from "@/features/admin/components/local-time";
import { entryKinds, entryStatuses, isEntryKind } from "@/features/admin/data/kinds";
import { getEntry } from "@/features/admin/server/entries";
import { Field, Select, TextareaField } from "@/shared/components/fields";

type Props = PageProps<"/admin/entries/[kind]/[id]">;

const box = "border border-line-card bg-card p-5 sm:p-7";

/** A web address becomes a link. Anything else stays text. */
function Fact({ value }: { value: string }) {
  if (!/^https?:\/\//i.test(value)) return value;
  return (
    <a className="underline underline-offset-4" href={value} target="_blank" rel="noreferrer nofollow">
      {value}
    </a>
  );
}

async function Entry({ params }: Props) {
  const { kind, id } = await params;
  const entry = isEntryKind(kind) ? await getEntry(kind, id) : null;
  if (!isEntryKind(kind) || !entry) notFound();
  const list = `/admin/entries/${kind}`;

  return (
    <>
      <Link className="text-sm font-medium underline underline-offset-4" href={list}>
        {entryKinds[kind].title}
      </Link>
      <h1 className="mt-3 mb-1 text-h2 wrap-anywhere">{entry.name}</h1>
      <p className="mb-7 text-sm text-quiet">
        <LocalTime iso={entry.createdAt.toISOString()} />
      </p>
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className={box}>
          <dl className="mb-6">
            {entry.facts.map(
              ({ label, value }) =>
                value && (
                  <div key={label} className="flex justify-between gap-6 border-b border-line-card py-2.5 text-md">
                    <dt className="shrink-0 text-quiet">{label}</dt>
                    <dd className="min-w-0 text-right font-medium wrap-anywhere">
                      <Fact value={value} />
                    </dd>
                  </div>
                ),
            )}
          </dl>
          <h2 className="mb-2 text-lg">{entry.question}</h2>
          <p className="max-w-none text-md whitespace-pre-wrap wrap-anywhere">{entry.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a className={actionClass()} href={`mailto:${encodeURIComponent(entry.email)}`}>
              Reply by email
            </a>
            {entry.hasResume && (
              <a
                className={actionClass("quiet")}
                href={`/api/admin/resumes/${id}`}
                target="_blank"
                rel="noreferrer"
              >
                Open resume
              </a>
            )}
          </div>
        </section>
        <section className={box}>
          <AdminForm label="Status and notes" endpoint={`/api/admin/entries/${kind}/${id}`} method="PATCH">
            <Field id="status" label="Status" full>
              <Select
                id="status"
                name="status"
                options={toOptions(entryStatuses[kind])}
                defaultValue={entry.status}
              />
            </Field>
            <TextareaField
              id="notes"
              label="Notes, only for the team"
              name="notes"
              defaultValue={entry.notes ?? ""}
              maxLength={5000}
            />
          </AdminForm>
        </section>
      </div>
      <div className="mt-8">
        <DeleteButton
          endpoint={`/api/admin/entries/${kind}/${id}`}
          what={entry.hasResume ? "this application and its resume" : "this entry"}
          after={list}
        />
      </div>
    </>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Entry {...props} />
    </AdminGate>
  );
}
