import type { Project } from "@/generated/prisma/client";
import { InputField, TextareaField } from "@/shared/components/fields";
import { Checkbox, PositionField, SlugField } from "./form-parts";
import { ImageField } from "./image-field";

export function ProjectFields({ project }: { project: Project | null }) {
  return (
    <>
      <InputField id="title" label="Title" name="title" defaultValue={project?.title} maxLength={120} required />
      <SlugField id="slug" value={project?.slug} />
      <InputField
        id="category"
        label="Category, such as Mobile app"
        name="category"
        defaultValue={project?.category}
        maxLength={120}
        required
      />
      <PositionField id="position" value={project?.position} />
      <TextareaField id="summary" label="Summary" name="summary" defaultValue={project?.summary} maxLength={300} required />
      <TextareaField id="brief" label="The brief" name="brief" defaultValue={project?.brief} maxLength={2000} required />
      <TextareaField
        id="solution"
        label="What we built"
        name="solution"
        defaultValue={project?.solution}
        maxLength={2000}
        required
      />
      <ImageField url={project?.imageUrl ?? ""} />
      <InputField
        id="imageAlt"
        label="What the picture shows"
        name="imageAlt"
        defaultValue={project?.imageAlt ?? ""}
        maxLength={200}
      />
      <div className="col-span-full flex flex-col gap-3">
        <Checkbox label="Show it on the site" name="published" defaultChecked={project?.published} />
        <Checkbox
          label="Also show it on the home page (the first three)"
          name="featured"
          defaultChecked={project?.featured}
        />
      </div>
    </>
  );
}
