import { ButtonLink } from "@/shared/components/button";
import { Reveal } from "@/shared/components/reveal";
import { Section } from "@/shared/components/section";
import { UploadedPicture } from "@/shared/components/uploaded-picture";
import { pictureShapes } from "@/shared/config/picture-shapes";
import type { Post, PostSummary } from "../data/post";
import { findHeadings } from "../data/post-body";
import { PostBody } from "./post-body";
import { PostCard } from "./post-card";

const minHeadings = 3;

/** Everything on the page of a post under its hero. */
export function PostArticle({ post, related }: { post: Post; related: PostSummary[] }) {
  const headings = findHeadings(post.body);
  const sections = headings.filter(({ level }) => level === 2);

  return (
    <>
      <Section light contentClass="flex flex-col gap-block">
        {post.imageUrl && (
          <UploadedPicture
            url={post.imageUrl}
            alt={post.imageAlt}
            className={pictureShapes.posts.className}
            priority
          />
        )}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[220px_minmax(0,720px)] md:gap-split">
          {sections.length >= minHeadings && (
            <nav className="md:sticky md:top-8" aria-labelledby="on-this-page">
              <h2 id="on-this-page" className="pb-3 text-md font-medium tracking-normal">
                On this page
              </h2>
              <ul className="border-t border-line text-md">
                {sections.map(({ id, text }) => (
                  <li key={id} className="border-b border-line">
                    <a
                      className="block py-2.5 text-quiet underline-offset-[5px] hover:text-ink hover:underline"
                      href={`#${id}`}
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <article className="md:col-start-2">
            <PostBody body={post.body} headings={headings} />
          </article>
        </div>
      </Section>

      {related.length > 0 && (
        <Section>
          <Reveal>
            <h2>Read next</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((other) => (
              <Reveal key={other.slug}>
                <PostCard post={other} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section light spacing="compact">
        <Reveal className="flex flex-wrap items-center justify-between gap-6">
          <h2>Have a software project in mind?</h2>
          <ButtonLink className="self-center" href="/contact" tone="dark">
            Start a project
          </ButtonLink>
        </Reveal>
      </Section>
    </>
  );
}
