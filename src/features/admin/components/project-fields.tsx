import type { Project } from "@/generated/prisma/client";
import { InputField, SwitchField, TextareaField } from "./fields";
import { FormColumns, FormSection, PositionField, SlugField } from "./form-parts";
import { ImageField } from "./image-field";

export function ProjectFields({ project }: { project: Project | null }) {
  return (
    <FormColumns
      side={
        <>
          <FormSection title="On the site">
            <SwitchField
              id="published"
              label="Published"
              hint="Shown on the work page."
              name="published"
              defaultChecked={project?.published}
            />
            <SwitchField
              id="featured"
              label="On the home page"
              hint="The first three are shown there."
              name="featured"
              defaultChecked={project?.featured}
            />
            <PositionField id="position" value={project?.position} />
          </FormSection>
          <FormSection title="Picture">
            <ImageField
              use="projects"
              url={project?.imageUrl ?? ""}
              alt={project?.imageAlt ?? ""}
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
          defaultValue={project?.title}
          maxLength={120}
          full
          required
        />
        <SlugField id="slug" value={project?.slug} />
        <InputField
          id="category"
          label="Category"
          hint="Such as Mobile app."
          name="category"
          defaultValue={project?.category}
          maxLength={120}
          required
        />
        <TextareaField
          id="summary"
          label="Summary"
          name="summary"
          defaultValue={project?.summary}
          maxLength={300}
          required
        />
      </FormSection>
      <FormSection title="Story">
        <TextareaField
          id="brief"
          label="The brief"
          name="brief"
          defaultValue={project?.brief}
          maxLength={2000}
          required
        />
        <TextareaField
          id="solution"
          label="What we built"
          name="solution"
          defaultValue={project?.solution}
          maxLength={2000}
          required
        />
      </FormSection>
    </FormColumns>
  );
}
