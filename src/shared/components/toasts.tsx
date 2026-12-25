import { toast, Toaster } from "sonner";
import { CheckIcon, CloseIcon } from "./icons";

const icon = "size-6 rounded-full p-1.5 text-white";

/**
 * Where toasts appear. An open modal covers the page and blocks clicks on it, so each
 * modal has a place of its own: give it the id of the dialog.
 */
export function Toasts({ id }: { id?: string }) {
  return (
    <Toaster
      id={id}
      position="bottom-right"
      closeButton
      icons={{
        success: <CheckIcon className={`${icon} bg-teal`} />,
        error: <CloseIcon className={`${icon} bg-danger`} />,
        close: <CloseIcon className="size-4" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "on-light flex w-(--width) items-start gap-3 border border-line-card bg-card p-4 font-sans text-ink shadow-lift outline-offset-2 outline-focus focus-visible:outline-2",
          content: "min-w-0 grow",
          title: "text-sm/6 font-medium",
          closeButton:
            "order-last flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-quiet hover:text-ink",
        },
      }}
    />
  );
}

type ToastOptions = {
  failed?: boolean;
  /** What the message is about. Inside an open modal the toast appears there. */
  from?: Element | null;
};

/** Says how something went. What is wrong with one field is shown under that field instead. */
export function showToast(message: string, { failed = false, from }: ToastOptions = {}) {
  const toasterId = from?.closest("dialog[open]")?.id;
  if (failed) toast.error(message, { toasterId, duration: 8000 });
  else toast.success(message, { toasterId, duration: 5000 });
}
