import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { site } from "@/shared/config/site";

export const shareImageSize = { width: 1200, height: 630 };
export const shareImageType = "image/jpeg";

const root = process.cwd();

/**
 * Draws the heading on the site's gradient, during the build. ImageResponse has
 * its own small set of styles, so Tailwind classes and tokens don't work here.
 */
async function drawShareImage(heading: string) {
  "use cache";
  cacheLife("max");

  const [background, logo, inter] = await Promise.all([
    readFile(join(root, "src/shared/assets/og-background.jpg"), "base64"),
    readFile(join(root, "src/shared/assets/logo-white.svg"), "base64"),
    readFile(join(root, "node_modules/@fontsource/inter/files/inter-latin-500-normal.woff")),
  ]);

  const image = new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          color: "#fff",
          fontFamily: "Inter",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${background}`}
          alt=""
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0 }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${logo}`} alt={site.name} width={271} height={68} />
        <div
          style={{
            display: "flex",
            maxWidth: 670,
            // The title of a post can be long
            fontSize: heading.length > 60 ? 54 : 72,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            textWrap: "balance",
          }}
        >
          {heading}
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [{ name: "Inter", data: inter, weight: 500, style: "normal" }],
    },
  );

  // Some apps skip share images that are too heavy, and a JPEG is far smaller
  const jpeg = await sharp(Buffer.from(await image.arrayBuffer())).jpeg({ quality: 86 }).toBuffer();
  return jpeg.toString("base64");
}

/** The picture shown when someone shares a link to a page. */
export async function createShareImage(heading: string) {
  const image = Buffer.from(await drawShareImage(heading), "base64");
  return new Response(image, { headers: { "Content-Type": shareImageType } });
}
