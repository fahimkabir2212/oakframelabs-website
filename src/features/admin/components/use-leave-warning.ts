import { useEffect } from "react";

/** While active, asks before a link, a reload or closing the tab throws changes away. */
export function useLeaveWarning(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const handleUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    function handleClick(event: MouseEvent) {
      const link = (event.target as Element).closest?.("a[href]");
      const opensHere =
        link instanceof HTMLAnchorElement && !link.target && !event.ctrlKey && !event.metaKey;
      if (!opensHere || window.confirm("Leave without saving your changes?")) return;
      event.preventDefault();
      event.stopPropagation();
    }

    window.addEventListener("beforeunload", handleUnload);
    // On the window, to be there before the links of Next.js
    window.addEventListener("click", handleClick, true);
    return () => {
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("click", handleClick, true);
    };
  }, [active]);
}
