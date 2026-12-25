/** What a table shows. It is all in the address, so it can be shared and survives a reload. */
export type TableView<Sort extends string = string> = {
  path: string;
  q: string;
  status?: string;
  sort: Sort;
  descending: boolean;
  page: number;
};

type Query = Record<string, string | string[] | undefined>;

type TableRules<Sort extends string> = {
  /** The statuses to filter by. */
  statuses: Record<string, string>;
  sorts: readonly Sort[];
  /** How it is sorted at first. A minus in front turns it around, as in the address. */
  defaultSort: Sort | `-${Sort}`;
};

/** Reads the view from the address. What makes no sense there is left out. */
export function readView<Sort extends string>(
  path: string,
  query: Query,
  { statuses, sorts, defaultSort }: TableRules<Sort>,
): TableView<Sort> {
  const text = (name: string) => (typeof query[name] === "string" ? query[name] : "");
  const isSort = (value: string) => sorts.some((sort) => value === sort || value === `-${sort}`);
  const sort = isSort(text("sort")) ? text("sort") : defaultSort;

  return {
    path,
    q: text("q").trim().slice(0, 100),
    status: Object.hasOwn(statuses, text("status")) ? text("status") : undefined,
    sort: sort.replace(/^-/, "") as Sort,
    descending: sort.startsWith("-"),
    page: Math.min(Math.max(Math.trunc(Number(text("page"))) || 1, 1), 10_000),
  };
}

/** The address of a view, with some of it changed. Any other change goes back to page 1. */
export function viewAddress(view: TableView, change: Partial<TableView>) {
  const { path, q, status, sort, descending, page } = { ...view, page: 1, ...change };
  const search = new URLSearchParams();
  if (q) search.set("q", q);
  if (status) search.set("status", status);
  search.set("sort", `${descending ? "-" : ""}${sort}`);
  if (page > 1) search.set("page", String(page));
  return `${path}?${search}`;
}
