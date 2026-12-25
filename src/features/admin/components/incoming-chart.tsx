"use client";

import { useState, useSyncExternalStore } from "react";
import { Bar, BarChart, BarStack, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/shared/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";
import { Skeleton } from "@/shared/ui/skeleton";
import { entryKinds, type EntryKind } from "../data/kinds";

const config = {
  messages: { label: entryKinds.messages.title, color: "var(--chart-1)" },
  demos: { label: entryKinds.demos.title, color: "var(--chart-2)" },
  applications: { label: entryKinds.applications.title, color: "var(--chart-3)" },
} satisfies ChartConfig;

const kinds = Object.keys(config) as EntryKind[];
const ranges = { "7": "Last 7 days", "30": "Last 30 days", "90": "Last 90 days" };

type Hour = { kind: EntryKind; hour: string; count: number };
type Day = Record<EntryKind, number> & { day: string };

const never = () => () => {};
const dayName = (date: Date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

/** Every day of the range, also those without entries, where the admin is. */
function toDays(hours: Hour[], range: number): Day[] {
  const today = new Date();
  const days = new Map<string, Day>();
  for (let ago = range - 1; ago >= 0; ago--) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ago);
    days.set(date.toDateString(), { day: dayName(date), messages: 0, demos: 0, applications: 0 });
  }
  for (const { kind, hour, count } of hours) {
    const day = days.get(new Date(hour).toDateString());
    if (day) day[kind] += count;
  }
  return [...days.values()];
}

/** The same numbers for screen readers. */
function DayTable({ days }: { days: Day[] }) {
  return (
    <table className="sr-only">
      <caption>What came in on each day. Days without entries are left out.</caption>
      <thead>
        <tr>
          <th>Day</th>
          {kinds.map((kind) => (
            <th key={kind}>{config[kind].label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {days
          .filter((day) => kinds.some((kind) => day[kind] > 0))
          .map((day) => (
            <tr key={day.day}>
              <th>{day.day}</th>
              {kinds.map((kind) => (
                <td key={kind}>{day[kind]}</td>
              ))}
            </tr>
          ))}
      </tbody>
    </table>
  );
}

/** Client component: what came in on each day. Only the browser knows when a day starts. */
export function IncomingChart({ hours }: { hours: Hour[] }) {
  const [range, setRange] = useState<keyof typeof ranges>("30");
  const inBrowser = useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
  const days = inBrowser ? toDays(hours, Number(range)) : [];
  const total = days.reduce((sum, day) => sum + day.messages + day.demos + day.applications, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Incoming</h2>
        </CardTitle>
        <CardDescription>
          {inBrowser ? `${total} ${total === 1 ? "entry" : "entries"}, without spam` : "Loading…"}
        </CardDescription>
        <CardAction>
          <Select value={range} onValueChange={(value) => setRange(value as keyof typeof ranges)}>
            <SelectTrigger className="w-36" aria-label="Days in the chart">
              <SelectValue>{ranges[range]}</SelectValue>
            </SelectTrigger>
            <SelectContent align="end">
              {Object.entries(ranges).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        {inBrowser ? (
          <>
            <ChartContainer config={config} className="aspect-auto h-64 w-full">
              <BarChart accessibilityLayer data={days} margin={{ left: 0, right: 0, top: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={28}
                />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
                <ChartTooltip content={<ChartTooltipContent className="min-w-40" />} />
                <ChartLegend itemSorter={null} content={<ChartLegendContent />} />
                <BarStack stackId="day" radius={[4, 4, 0, 0]}>
                  {kinds.map((kind) => (
                    <Bar
                      key={kind}
                      dataKey={kind}
                      fill={`var(--color-${kind})`}
                      // A gap in the colour of the card between the parts of a bar
                      stroke="var(--card)"
                      strokeWidth={range === "90" ? 1 : 2}
                      maxBarSize={24}
                      isAnimationActive={false}
                    />
                  ))}
                </BarStack>
              </BarChart>
            </ChartContainer>
            <DayTable days={days} />
          </>
        ) : (
          <Skeleton className="h-64 w-full" />
        )}
      </CardContent>
    </Card>
  );
}
