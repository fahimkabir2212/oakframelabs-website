import { SearchXIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/shared/ui/empty";

/** For something that was deleted, or an address that was never right. */
export default function NotFound() {
  return (
    <Empty className="py-24">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchXIcon />
        </EmptyMedia>
        <EmptyTitle>This is not here</EmptyTitle>
        <EmptyDescription>It may have been deleted, or the address is wrong.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" asChild>
          <Link href="/admin">Back to the dashboard</Link>
        </Button>
      </EmptyContent>
    </Empty>
  );
}
