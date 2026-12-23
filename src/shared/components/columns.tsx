import { Reveal } from "./reveal";

type Item = { title: string; text: string };

const grid = "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4";
const column = "flex flex-col gap-2 border-t pt-5";

function ColumnText({ title, text }: Item) {
  return (
    <>
      <h3>{title}</h3>
      <p className="text-quiet">{text}</p>
    </>
  );
}

/** Four short texts side by side. */
export function Columns({ items }: { items: Item[] }) {
  return (
    <div className={grid}>
      {items.map((item) => (
        <Reveal key={item.title} className={`${column} border-line`}>
          <ColumnText {...item} />
        </Reveal>
      ))}
    </div>
  );
}

/** The same columns as an ordered process. */
export function Steps({ items }: { items: Item[] }) {
  return (
    <ol className={grid}>
      {items.map((item) => (
        <Reveal
          as="li"
          key={item.title}
          className={`${column} relative border-step before:absolute before:-top-1 before:left-0 before:size-2 before:bg-blue`}
        >
          <ColumnText {...item} />
        </Reveal>
      ))}
    </ol>
  );
}
