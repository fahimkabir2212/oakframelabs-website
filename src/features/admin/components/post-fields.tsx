import type { BodyNode } from "@/features/blog/data/post-body";
import type { Post } from "@/generated/prisma/client";
import { InputField, SwitchField, TextareaField } from "./fields";
import { FormColumns, FormSection } from "./form-parts";
import { ImageField } from "./image-field";
import { PostButtons } from "./post-actions";
import { RichTextField } from "./rich-text-field";
import { TitleAndSlug } from "./title-and-slug";

type PostFieldsProps = {
  post: Post | null;
  /** The topics of other posts, to choose from. */
  topics: string[];
  /** Who is writing, for a new post. */
  writer?: string;
};

export function PostFields({ post, topics, writer }: PostFieldsProps) {
  return (
    <>
      <FormColumns
        side={
          <>
            <FormSection title="On the site">
              <SwitchField
                // Starts again when a button has changed it
                key={String(post?.published)}
                id="published"
                label="Published"
                hint="While this is off, only admins can see the post."
                name="published"
                defaultChecked={post?.published}
              />
              <InputField
                id="topic"
                label="Topic"
                hint="Choose one or type a new one."
                name="topic"
                defaultValue={post?.topic}
                list="topics"
                autoComplete="off"
                maxLength={60}
                full
                required
              />
              <datalist id="topics">
                {topics.map((topic) => (
                  <option key={topic} value={topic} />
                ))}
              </datalist>
              <InputField
                id="author"
                label="Author"
                hint="Everyone can see this name. Leave it empty to post as Oakframe Labs."
                name="author"
                defaultValue={post ? (post.author ?? "") : writer}
                autoComplete="off"
                maxLength={120}
                full
              />
            </FormSection>
            <FormSection
              title="Cover picture"
              description="At the top of the post, in the lists and in shared links."
            >
              <ImageField use="posts" url={post?.imageUrl ?? ""} alt={post?.imageAlt ?? ""} />
            </FormSection>
            <FormSection
              title="Search engines"
              description="Leave these empty to use the title and the summary."
            >
              <InputField
                id="seoTitle"
                label="Search title"
                hint="Up to about 45 characters show in full."
                name="seoTitle"
                defaultValue={post?.seoTitle ?? ""}
                maxLength={120}
                full
              />
              <TextareaField
                id="seoDescription"
                label="Search description"
                hint="Up to about 160 characters show in full."
                name="seoDescription"
                defaultValue={post?.seoDescription ?? ""}
                maxLength={300}
              />
            </FormSection>
          </>
        }
      >
        <FormSection title="Post">
          <TitleAndSlug
            title={post?.title}
            slug={post?.slug}
            hint={
              post?.publishedAt
                ? "The part after /blog/. Links to the old address will lead to the new one."
                : "The part after /blog/."
            }
          />
          <TextareaField
            id="summary"
            label="Summary"
            hint="One or two sentences, for the lists and the top of the post."
            name="summary"
            defaultValue={post?.summary}
            maxLength={300}
            required
          />
          <RichTextField
            id="body"
            label="Text"
            name="body"
            value={(post?.body as BodyNode | undefined) ?? null}
          />
        </FormSection>
      </FormColumns>
      <PostButtons post={post && { id: post.id, slug: post.slug, published: post.published }} />
    </>
  );
}
