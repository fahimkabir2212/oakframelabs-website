import { Badge } from "@/shared/ui/badge";

/** new: someone has to look at it. active: being worked on. good: done, or on the site. */
export type StatusTone = "new" | "active" | "good" | "off";

const dots: Record<StatusTone, string> = {
  new: "bg-chart-1",
  active: "bg-amber-500",
  good: "bg-chart-3",
  off: "bg-muted-foreground/50",
};

export function StatusBadge({ label, tone }: { label: string; tone: StatusTone }) {
  return (
    <Badge variant="outline" className="gap-1.5">
      <span className={`size-1.5 rounded-full ${dots[tone]}`} aria-hidden="true" />
      {label}
    </Badge>
  );
}
