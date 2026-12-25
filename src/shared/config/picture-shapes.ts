export type PictureUse = "posts" | "projects" | "products" | "text";

type Shape = {
  /** Tailwind classes of the box that the site shows the picture in. */
  className: string;
  /** How people write the shape. */
  ratio: string;
  /** The best size, which also gives the exact shape. */
  width: number;
  height: number;
  /** Narrower pictures look blurred. */
  minWidth: number;
  /** Where the site still cuts off a part. */
  note?: string;
};

/** The shape of each kind of picture: for the site, and for the checks in the admin panel. */
export const pictureShapes = {
  // As a share image. Covers have a title in them, so nothing may be cut off
  posts: {
    className: "aspect-[40/21] w-full",
    ratio: "1.91:1",
    width: 2400,
    height: 1260,
    minWidth: 1200,
  },
  projects: {
    className: "aspect-video w-full",
    ratio: "16:9",
    width: 2560,
    height: 1440,
    minWidth: 1280,
    note: "The home page cuts off the edges on wide screens, so keep what matters in the middle.",
  },
  products: {
    className: "aspect-[4/3] w-full",
    ratio: "4:3",
    width: 1600,
    height: 1200,
    minWidth: 1000,
  },
} satisfies Record<Exclude<PictureUse, "text">, Shape>;

export const maxPictureBytes = 4 * 1024 * 1024;
const maxSide = 6000;
/** Pictures in the text of a post can have any shape. This is how wide the text is. */
const minTextWidth = 720;
/** How far off the shape may be: 3%, which cuts off too little to see. */
const tolerance = 0.03;

const files = "JPG, PNG or WebP, up to 4 MB.";
/** With spaces that keep it on one line. */
const pixels = (width: number, height: number) => `${width}\u00a0×\u00a0${height}`;
const smallest = ({ width, height, minWidth }: Shape) =>
  pixels(minWidth, Math.round((minWidth * height) / width));

/** What to say under a field for a picture. */
export function pictureHint(use: PictureUse) {
  if (use === "text")
    return `Best: about ${2 * minTextWidth} pixels wide, at least ${minTextWidth}. Any shape. ${files}`;
  const shape: Shape = pictureShapes[use];
  return [
    `Best: ${pixels(shape.width, shape.height)} pixels (${shape.ratio}).`,
    `At least ${smallest(shape)}.`,
    files,
    shape.note,
  ]
    .filter(Boolean)
    .join(" ");
}

/** Says what is wrong with the size of a picture, if anything. */
export function pictureProblem(use: PictureUse, width: number, height: number) {
  const is = `This picture is ${pixels(width, height)} pixels.`;
  if (Math.max(width, height) > maxSide) return `${is} The limit is ${maxSide} on each side.`;
  if (use === "text")
    return width < minTextWidth ? `${is} It has to be at least ${minTextWidth} wide.` : undefined;
  const shape: Shape = pictureShapes[use];
  if (Math.abs((width / height) * (shape.height / shape.width) - 1) > tolerance)
    return `${is} Its shape has to be ${shape.ratio}, such as ${pixels(shape.width, shape.height)}.`;
  // A little off, as the shape may be
  if (width < shape.minWidth * (1 - tolerance))
    return `${is} It has to be at least ${smallest(shape)}.`;
}
