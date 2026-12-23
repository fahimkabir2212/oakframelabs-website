"use client";

import { useSearchParams } from "next/navigation";
import { Select } from "@/shared/components/fields";

type TopicSelectProps = { id: string; name: string; options: string[] };

/** Client component: starts on the topic in the address, such as /contact?topic=Oakframe%20Flow. */
export function TopicSelect({ options, ...props }: TopicSelectProps) {
  const topic = useSearchParams().get("topic") ?? "";
  const initial = options.includes(topic) ? topic : options[0];

  return <Select key={initial} options={options} defaultValue={initial} {...props} />;
}
