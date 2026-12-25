import { offers } from "@/features/careers/data/content";
import { employmentLabels, salaryPeriodLabels, teamLabels } from "@/features/careers/data/roles";
import type { Job } from "@/generated/prisma/client";
import { Field, InputField, Select, TextareaField } from "@/shared/components/fields";
import { jobStatusLabels } from "../data/kinds";
import { ListField, PositionField, SlugField, toOptions } from "./form-parts";

export function JobFields({ job }: { job: Job | null }) {
  return (
    <>
      <InputField id="title" label="Title" name="title" defaultValue={job?.title} maxLength={120} required />
      <SlugField id="slug" value={job?.slug} />
      <Field id="status" label="Status (only open jobs are on the site)">
        <Select id="status" name="status" options={toOptions(jobStatusLabels)} defaultValue={job?.status} />
      </Field>
      <PositionField id="position" value={job?.position} />
      <Field id="team" label="Team">
        <Select id="team" name="team" options={toOptions(teamLabels)} defaultValue={job?.team} />
      </Field>
      <Field id="employment" label="Hours">
        <Select
          id="employment"
          name="employment"
          options={toOptions(employmentLabels)}
          defaultValue={job?.employment}
        />
      </Field>
      <InputField
        id="location"
        label="Location"
        name="location"
        defaultValue={job?.location ?? "Remote or hybrid"}
        maxLength={120}
        required
      />
      <InputField
        id="salaryCurrency"
        label="Currency, such as USD"
        name="salaryCurrency"
        defaultValue={job?.salaryCurrency ?? "USD"}
        maxLength={3}
        required
      />
      <InputField
        id="salaryMin"
        label="Salary from (empty: not shown)"
        name="salaryMin"
        type="number"
        min={0}
        defaultValue={job?.salaryMin ?? ""}
      />
      <InputField
        id="salaryMax"
        label="Salary to"
        name="salaryMax"
        type="number"
        min={0}
        defaultValue={job?.salaryMax ?? ""}
      />
      <Field id="salaryPeriod" label="Salary is for">
        <Select
          id="salaryPeriod"
          name="salaryPeriod"
          options={toOptions(salaryPeriodLabels)}
          defaultValue={job?.salaryPeriod ?? "YEAR"}
        />
      </Field>
      <TextareaField id="summary" label="Summary" name="summary" defaultValue={job?.summary} maxLength={400} required />
      <ListField id="duties" label="What you’ll do" name="duties" items={job?.duties} />
      <ListField id="requirements" label="What you’ll bring" name="requirements" items={job?.requirements} />
      <ListField id="offers" label="What we offer" name="offers" items={job?.offers ?? offers} />
    </>
  );
}
