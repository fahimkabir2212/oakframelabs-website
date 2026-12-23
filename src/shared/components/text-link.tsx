import Link from "next/link";
import type { ReactNode } from "react";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      className="text-md/11 font-medium whitespace-nowrap underline underline-offset-[5px] hover:text-sky"
      href={href}
    >
      {children}
    </Link>
  );
}
