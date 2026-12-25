import { MinusIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/shared/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

type StatCardProps = {
  title: string;
  value: number;
  text: string;
  href: string;
  /** How much more or less than in the time before. */
  change?: number;
};

/** One number on the dashboard. A click on the card opens the list behind it. */
export function StatCard({ title, value, text, href, change }: StatCardProps) {
  const Icon = !change ? MinusIcon : change > 0 ? TrendingUpIcon : TrendingDownIcon;

  return (
    <Card className="relative transition-shadow hover:shadow-md">
      <CardHeader>
        <CardDescription>
          <Link
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
            href={href}
          >
            {title}
          </Link>
        </CardDescription>
        <CardTitle className="text-3xl font-semibold tabular-nums">{value}</CardTitle>
        {change !== undefined && (
          <CardAction>
            <Badge variant="outline">
              <Icon aria-hidden="true" />
              {change > 0 && "+"}
              {change}
              <span className="sr-only"> compared with the 30 days before</span>
            </Badge>
          </CardAction>
        )}
      </CardHeader>
      <CardFooter className="grow text-muted-foreground">{text}</CardFooter>
    </Card>
  );
}
