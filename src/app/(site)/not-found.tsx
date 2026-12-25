import type { Metadata } from "next";
import { NotFoundHero } from "@/shared/components/not-found-hero";

export const metadata: Metadata = {
  title: "Page not found",
};

/** For pages without content, such as a job that is closed. The layout is there already. */
export default function NotFound() {
  return <NotFoundHero />;
}
