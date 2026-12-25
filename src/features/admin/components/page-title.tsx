import type { ReactNode } from "react";

type PageTitleProps = {
  title: string;
  text?: ReactNode;
  /** Buttons, at the right end. */
  children?: ReactNode;
};

/** The first line of every page in the panel. */
export function PageTitle({ title, text, children }: PageTitleProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight wrap-anywhere">{title}</h1>
        {text && <p className="text-sm text-muted-foreground">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
