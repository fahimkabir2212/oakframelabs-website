import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/shared/config/site";
import type { BodyMark, BodyNode, Heading } from "../data/post-body";

const linkClass =
  "font-medium underline decoration-1 underline-offset-[4px] hover:text-blue hover:decoration-2";

function BodyLink({ href, children }: { href: string; children: ReactNode }) {
  // A full address of this site is a page of it too
  const own = href === site.url || href.startsWith(`${site.url}/`);
  const path = own ? href.slice(site.url.length) || "/" : href;
  if (path.startsWith("/") && !path.startsWith("/admin"))
    return (
      <Link className={linkClass} href={path}>
        {children}
      </Link>
    );
  return (
    <a className={linkClass} href={href} rel="noopener">
      {children}
    </a>
  );
}

function addMark(content: ReactNode, { type, attrs }: BodyMark): ReactNode {
  if (type === "bold") return <strong className="font-semibold">{content}</strong>;
  if (type === "italic") return <em>{content}</em>;
  if (type === "strike") return <s>{content}</s>;
  if (type === "code")
    return <code className="bg-ink/7 px-1.5 py-0.5 text-[0.9em] break-words">{content}</code>;
  return <BodyLink href={attrs?.href ?? "/"}>{content}</BodyLink>;
}

/** The text of a post. Only draws the parts it knows, so nothing else can get in. */
export function PostBody({ body, headings }: { body: BodyNode; headings: Heading[] }) {
  // Only headings at the top level can be linked to. They are in the same order
  const linked = (body.content ?? []).filter(({ type }) => type === "heading");
  const ids = new Map(linked.map((node, index) => [node, headings[index]?.id]));

  function draw(node: BodyNode, key: number): ReactNode {
    const { attrs } = node;
    const children = node.content?.map(draw);
    switch (node.type) {
      case "paragraph":
        // An empty line in the editor is only space, which the layout has already
        return children && <p key={key}>{children}</p>;
      case "heading": {
        const Tag = attrs?.level === 3 ? "h3" : "h2";
        return (
          <Tag key={key} id={ids.get(node)} className="scroll-mt-8">
            {children}
          </Tag>
        );
      }
      case "bulletList":
        return <ul key={key}>{children}</ul>;
      case "orderedList":
        return (
          <ol key={key} start={attrs?.start}>
            {children}
          </ol>
        );
      case "listItem":
        return <li key={key}>{children}</li>;
      case "blockquote":
        return (
          <blockquote key={key} className="border-l-2 border-blue pl-6">
            {children}
          </blockquote>
        );
      case "codeBlock":
        return (
          <pre
            key={key}
            className="overflow-x-auto bg-ink p-5 text-sm text-mist"
            tabIndex={0}
            data-lenis-prevent-horizontal
          >
            <code>{children}</code>
          </pre>
        );
      case "image":
        return (
          <Image
            key={key}
            className="h-auto w-full"
            src={attrs?.src ?? ""}
            alt={attrs?.alt ?? ""}
            width={attrs?.width ?? 1200}
            height={attrs?.height ?? 675}
            sizes="(max-width: 800px) 100vw, 720px"
          />
        );
      case "horizontalRule":
        return <hr key={key} className="border-line" />;
      case "hardBreak":
        return <br key={key} />;
      case "text":
        return <span key={key}>{(node.marks ?? []).reduce(addMark, node.text)}</span>;
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col gap-5 text-lead/[1.7] [&_li]:pl-1 [&_li>*+*]:mt-2 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-2 [&_ol]:pl-6 [&_p]:max-w-none [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6 [&>h2]:mt-6 [&>h2]:first:mt-0 [&>h3]:mt-3 [&>h3]:text-title">
      {body.content?.map(draw)}
    </div>
  );
}
