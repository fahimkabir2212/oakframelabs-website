type Item = { title: string; text: string };

function ColumnText({ title, text }: Item) {
  return (
    <>
      <h3>{title}</h3>
      <p className="quiet">{text}</p>
    </>
  );
}

/** Four short texts side by side. */
export function Columns({ items }: { items: Item[] }) {
  return (
    <div className="columns-4">
      {items.map((item) => (
        <div key={item.title}>
          <ColumnText {...item} />
        </div>
      ))}
    </div>
  );
}

/** The same columns as an ordered process. */
export function Steps({ items }: { items: Item[] }) {
  return (
    <ol className="columns-4 steps">
      {items.map((item) => (
        <li key={item.title}>
          <ColumnText {...item} />
        </li>
      ))}
    </ol>
  );
}
