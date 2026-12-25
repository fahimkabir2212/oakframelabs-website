import { useSyncExternalStore } from "react"

// Tailwind's md, where the sidebar becomes a sheet
const phones = "(width < 768px)"

function subscribe(onChange: () => void) {
  const query = window.matchMedia(phones)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(phones).matches,
    () => false
  )
}
