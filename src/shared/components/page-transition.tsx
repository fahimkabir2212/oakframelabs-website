import { ViewTransition, type ReactNode } from "react";

/*
 * The transition between pages. The header area is one shared element: it stays in
 * place and changes height while its text crosses over. The rest of the page then
 * fades. The timing is in page-transition.css.
 */

/** Around the section that is the header area of a page. */
export function HeroTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="page-hero" share="page-hero" enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}

/** Around the text inside the header area. */
export function HeroTextTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="page-hero-text" share="page-hero-text" default="none">
      {children}
    </ViewTransition>
  );
}

/** Around everything below the header area. Use it in page.tsx, not in the layout. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
