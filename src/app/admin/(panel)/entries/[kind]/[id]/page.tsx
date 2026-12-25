import { FileTextIcon, ReplyIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { AdminForm } from "@/features/admin/components/admin-form";
import { AdminGate } from "@/features/admin/components/admin-gate";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { SelectField, TextareaField } from "@/features/admin/components/fields";
import { LocalTime } from "@/features/admin/components/local-time";
import { PageTitle } from "@/features/admin/components/page-title";
import { entryKinds, entryStatuses, isEntryKind } from "@/features/admin/data/kinds";
import { getEntry } from "@/features/admin/server/entries";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";

type Props = PageProps<"/admin/entries/[kind]/[id]">;

/** A web address becomes a link. Anything else stays text. */
function Fact({ value }: { value: string }) {
  if (!/^https?:\/\//i.test(value)) return value;
  return (
    <a
      className="underline underline-offset-4"
      href={value}
      target="_blank"
      rel="noreferrer nofollow"
    >
      {value}
    </a>
  );
}

async function Entry({ params }: Props) {
  const { kind, id } = await params;
  const entry = isEntryKind(kind) ? await getEntry(kind, id) : null;
  if (!isEntryKind(kind) || !entry) notFound();
  const endpoint = `/api/admin/entries/${kind}/${id}`;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title={entry.name}
        text={
          <>
            {entryKinds[kind].one}, <LocalTime iso={entry.createdAt.toISOString()} />
          </>
        }
      >
        <Button asChild>
          <a href={`mailto:${encodeURIComponent(entry.email)}`}>
            <ReplyIcon />
            Reply by email
          </a>
        </Button>
        {entry.hasResume && (
          <Button variant="outline" asChild>
            <a href={`/api/admin/resumes/${id}`} target="_blank" rel="noreferrer">
              <FileTextIcon />
              Open resume
            </a>
          </Button>
        )}
        <DeleteButton
          label="Delete"
          endpoint={endpoint}
          what={entry.hasResume ? "this application and its resume" : "this entry"}
          after={`/admin/entries/${kind}`}
        />
      </PageTitle>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>Details</h2>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="divide-y">
                {entry.facts.map(
                  ({ label, value }) =>
                    value && (
                      <div
                        key={label}
                        className="grid gap-x-6 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[160px_minmax(0,1fr)]"
                      >
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="font-medium wrap-anywhere">
                          <Fact value={value} />
                        </dd>
                      </div>
                    ),
                )}
              </dl>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>
                <h2>{entry.question}</h2>
              </CardTitle>
            </CardHeader>
            <CardContent className="leading-relaxed whitespace-pre-wrap wrap-anywhere">
              {entry.text}
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>For the team</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AdminForm label="Status and notes" endpoint={endpoint} method="PATCH">
              <SelectField
                id="status"
                label="Status"
                name="status"
                options={entryStatuses[kind]}
                defaultValue={entry.status}
              />
              <TextareaField
                id="notes"
                label="Notes"
                hint="Only the team sees them."
                name="notes"
                defaultValue={entry.notes ?? ""}
                maxLength={5000}
              />
            </AdminForm>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function Page(props: Props) {
  return (
    <AdminGate>
      <Entry {...props} />
    </AdminGate>
  );
}
