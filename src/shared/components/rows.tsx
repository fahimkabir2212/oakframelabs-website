type RowsProps = {
  rows: { label: string; value: string }[];
  /** Vertical padding of each row. */
  rowClass?: string;
};

/** Label and value rows inside the software pictures. */
export function Rows({ rows, rowClass = "py-[7px]" }: RowsProps) {
  return (
    <div>
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className={`flex justify-between gap-3 border-t border-line-light ${rowClass}`}
        >
          {label}
          <b className="font-medium">{value}</b>
        </div>
      ))}
    </div>
  );
}
