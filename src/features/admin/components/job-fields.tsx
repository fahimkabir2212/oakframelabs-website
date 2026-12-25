import { offers } from "@/features/careers/data/content";
import { employmentLabels, salaryPeriodLabels, teamLabels } from "@/features/careers/data/roles";
import type { Job } from "@/generated/prisma/client";
import { jobStatusLabels } from "../data/kinds";
import { InputField, SelectField, TextareaField } from "./fields";
import { FormColumns, FormSection, ListField, PositionField, SlugField } from "./form-parts";

export function JobFields({ job }: { job: Job | null }) {
  return (
    <FormColumns
      side={
        <>
          <FormSection title="On the site">
            <SelectField
              id="status"
              label="Status"
              hint="Only open jobs are on the site."
              name="status"
              options={jobStatusLabels}
              defaultValue={job?.status}
              full
            />
            <PositionField id="position" value={job?.position} />
          </FormSection>
          <FormSection title="Salary" description="Leave the amounts empty to show no salary.">
            <InputField
              id="salaryMin"
              label="From"
              name="salaryMin"
              type="number"
              min={0}
              defaultValue={job?.salaryMin ?? ""}
            />
            <InputField
              id="salaryMax"
              label="To"
              name="salaryMax"
              type="number"
              min={0}
              defaultValue={job?.salaryMax ?? ""}
            />
            <InputField
              id="salaryCurrency"
              label="Currency"
              hint="Such as USD."
              name="salaryCurrency"
              defaultValue={job?.salaryCurrency ?? "USD"}
              maxLength={3}
              required
            />
            <SelectField
              id="salaryPeriod"
              label="For each"
              name="salaryPeriod"
              options={salaryPeriodLabels}
              defaultValue={job?.salaryPeriod ?? "YEAR"}
            />
          </FormSection>
        </>
      }
    >
      <FormSection title="Details">
        <InputField
          id="title"
          label="Title"
          name="title"
          defaultValue={job?.title}
          maxLength={120}
          required
        />
        <SlugField id="slug" value={job?.slug} />
        <SelectField
          id="team"
          label="Team"
          name="team"
          options={teamLabels}
          defaultValue={job?.team}
        />
        <SelectField
          id="employment"
          label="Hours"
          name="employment"
          options={employmentLabels}
          defaultValue={job?.employment}
        />
        <InputField
          id="location"
          label="Location"
          name="location"
          defaultValue={job?.location ?? "Remote or hybrid"}
          maxLength={120}
          full
          required
        />
        <TextareaField
          id="summary"
          label="Summary"
          name="summary"
          defaultValue={job?.summary}
          maxLength={400}
          required
        />
      </FormSection>
      <FormSection title="About the job">
        <ListField id="duties" label="What you’ll do" name="duties" items={job?.duties} />
        <ListField
          id="requirements"
          label="What you’ll bring"
          name="requirements"
          items={job?.requirements}
        />
        <ListField id="offers" label="What we offer" name="offers" items={job?.offers ?? offers} />
      </FormSection>
    </FormColumns>
  );
}
