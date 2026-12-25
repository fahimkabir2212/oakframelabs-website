import { Skeleton } from "@/shared/ui/skeleton";

/** In place of a page while it loads. */
export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-6" role="status">
      <span className="sr-only">Loading…</span>
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-8 w-full max-w-md" />
      <Skeleton className="h-80 w-full" />
    </div>
  );
}
