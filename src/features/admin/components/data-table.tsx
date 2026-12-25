import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon, InboxIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/shared/ui/empty";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/shared/ui/table";
import { viewAddress, type TableView } from "../table-view";

export type Column<Row> = {
  title: string;
  /** The name to sort by. Without one the column can't be sorted. */
  sort?: string;
  /** For the head and the cells, such as the width or "max-md:hidden". */
  className?: string;
  /** Only for screen readers, such as over a menu. */
  hideTitle?: boolean;
  cell: (row: Row) => ReactNode;
};

type DataTableProps<Row> = {
  label: string;
  columns: Column<Row>[];
  rows: Row[];
  /** Said when there are no rows. */
  empty: string;
  /** How it is sorted now. Without it the heads are plain text. */
  view?: TableView;
};

/** The title of a column, as a link that sorts by it, or turns the order around. */
function SortLink({ view, sort, title }: { view: TableView; sort: string; title: string }) {
  const isOn = view.sort === sort;
  const Icon = !isOn ? ChevronsUpDownIcon : view.descending ? ArrowDownIcon : ArrowUpIcon;

  return (
    <Button className="-ml-2.5" variant="ghost" size="sm" asChild>
      <Link
        href={viewAddress(view, { sort, descending: isOn && !view.descending })}
        scroll={false}
        replace
      >
        {title}
        <Icon className={isOn ? undefined : "text-muted-foreground"} aria-hidden="true" />
      </Link>
    </Button>
  );
}

/** Any table of the panel. The first link in a row can cover it all, with RowLink. */
export function DataTable<Row extends { id: string }>({
  label,
  columns,
  rows,
  empty,
  view,
}: DataTableProps<Row>) {
  if (rows.length === 0)
    return (
      <Empty className="border py-14">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>{view?.q || view?.status ? "Nothing found" : empty}</EmptyTitle>
          {(view?.q || view?.status) && (
            <EmptyDescription>Try another search or status.</EmptyDescription>
          )}
        </EmptyHeader>
      </Empty>
    );

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table aria-label={label}>
        <TableHeader className="bg-muted">
          <TableRow className="hover:bg-transparent">
            {columns.map(({ title, sort, className, hideTitle }) => (
              <TableHead
                key={title}
                className={`px-3 sm:px-4 ${className ?? ""}`}
                aria-sort={
                  view && sort && view.sort === sort
                    ? view.descending
                      ? "descending"
                      : "ascending"
                    : undefined
                }
              >
                {view && sort ? (
                  <SortLink view={view} sort={sort} title={title} />
                ) : (
                  <span className={hideTitle ? "sr-only" : undefined}>{title}</span>
                )}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} className="relative">
              {columns.map(({ title, className, cell }) => (
                <TableCell key={title} className={`px-3 py-2.5 sm:px-4 ${className ?? ""}`}>
                  {cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

/** The main text of a row and a line under it. A click anywhere in the row opens it. */
export function RowLink({ href, title, text }: { href: string; title: string; text: string }) {
  return (
    <div className="max-w-36 sm:max-w-72">
      <Link
        className="block truncate font-medium outline-none after:absolute after:inset-0 focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
        href={href}
      >
        {title}
      </Link>
      <span className="block truncate text-muted-foreground">{text}</span>
    </div>
  );
}

type PagesProps = { view: TableView; page: number; pages: number; total: number };

/** Under a table: how many rows there are, and the way to the other pages. */
export function Pages({ view, page, pages, total }: PagesProps) {
  const turn = (to: number, label: string) =>
    to < 1 || to > pages ? (
      <Button variant="outline" size="sm" disabled>
        {label}
      </Button>
    ) : (
      <Button variant="outline" size="sm" asChild>
        <Link href={viewAddress(view, { page: to })}>{label}</Link>
      </Button>
    );

  return (
    <nav
      className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground"
      aria-label="Pages"
    >
      <p>
        {total} {total === 1 ? "result" : "results"}
      </p>
      {pages > 1 && (
        <div className="flex items-center gap-2">
          <span className="mr-2">
            Page {page} of {pages}
          </span>
          {turn(page - 1, "Previous")}
          {turn(page + 1, "Next")}
        </div>
      )}
    </nav>
  );
}
