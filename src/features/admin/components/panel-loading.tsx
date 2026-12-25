import { Spinner } from "@/shared/ui/spinner";

/** Before it is known who is there. Shows nothing of the panel. */
export function PanelLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center text-muted-foreground">
      <Spinner className="size-5" />
    </div>
  );
}
