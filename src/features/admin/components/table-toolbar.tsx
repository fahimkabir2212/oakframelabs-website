"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/shared/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/shared/ui/input-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Spinner } from "@/shared/ui/spinner";
import { viewAddress, type TableView } from "../table-view";

type TableToolbarProps = {
  view: TableView;
  statuses: Record<string, string>;
  /** What the search looks through, such as "Search name or email". */
  placeholder: string;
};

const all = "all";

/** Client component: searches and filters the table under it by changing the address. */
export function TableToolbar({ view, statuses, placeholder }: TableToolbarProps) {
  const router = useRouter();
  const [text, setText] = useState(view.q);
  /** The last search that is known here, to notice one that came with a link or "back". */
  const [known, setKnown] = useState(view.q);
  const [busy, startTransition] = useTransition();

  if (view.q !== known && !busy) {
    setKnown(view.q);
    setText(view.q);
  }

  function show(change: Partial<TableView>) {
    startTransition(() => router.replace(viewAddress(view, change), { scroll: false }));
  }

  // Searches once the typing pauses
  useEffect(() => {
    const q = text.trim();
    if (q === known) return;
    const timer = setTimeout(() => {
      setKnown(q);
      startTransition(() => router.replace(viewAddress(view, { q }), { scroll: false }));
    }, 300);
    return () => clearTimeout(timer);
  }, [text, known, router, view]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <InputGroup className="w-full sm:w-72">
        <InputGroupAddon>{busy ? <Spinner /> : <SearchIcon />}</InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label={placeholder}
          placeholder={placeholder}
          maxLength={100}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </InputGroup>
      <Select
        value={view.status ?? all}
        onValueChange={(status) => show({ status: status === all ? undefined : status })}
      >
        <SelectTrigger className="w-40" aria-label="Filter by status">
          <SelectValue>{view.status ? statuses[view.status] : "All statuses"}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={all}>All statuses</SelectItem>
          {Object.entries(statuses).map(([status, label]) => (
            <SelectItem key={status} value={status}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {(view.q || view.status) && (
        <Button
          variant="ghost"
          onClick={() => {
            setText("");
            setKnown("");
            show({ q: "", status: undefined });
          }}
        >
          Clear
          <XIcon />
        </Button>
      )}
    </div>
  );
}
