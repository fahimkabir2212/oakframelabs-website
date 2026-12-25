"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Button } from "./button";
import { CloseIcon } from "./icons";
import { lockScroll } from "./smooth-scroll";
import { Toasts } from "./toasts";

type ModalProps = {
  /** Text of the button that opens the modal. */
  buttonLabel: string;
  buttonTone?: ComponentProps<typeof Button>["tone"];
  /** Places the button, as on Button. */
  buttonClass?: string;
  title: string;
  /** A line under the title. */
  subtitle?: string;
  children: ReactNode;
};

const motion =
  "transition-[opacity,translate,display,overlay] transition-discrete duration-300 ease-smooth not-open:translate-y-6 not-open:opacity-0 starting:open:translate-y-6 starting:open:opacity-0";
const backdrop =
  "backdrop:bg-ink/70 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-300 not-open:backdrop:opacity-0 starting:open:backdrop:opacity-0 motion-reduce:backdrop:transition-none";

/**
 * Client component: a button and the modal it opens. The content stays rendered on
 * the server. The browser's own dialog keeps the Tab key inside, closes with Escape
 * and gives the focus back to the button. On phones it rises from the bottom edge.
 * What was filled in is gone once it closes: every opening starts afresh.
 */
export function Modal({
  buttonLabel,
  buttonTone,
  buttonClass,
  title,
  subtitle,
  children,
}: ModalProps) {
  const id = useId();
  const titleId = `${id}-title`;
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const pressedOutside = useRef(false);
  const [opening, setOpening] = useState(0);

  // Next.js keeps a page in the document when the visitor leaves, so close the modal then
  useLayoutEffect(() => {
    const element = dialog.current;
    return () => {
      if (!element?.open) return;
      element.close();
      lockScroll(false);
    };
  }, []);

  function open() {
    // Resets the content now and not on closing, so that it doesn't change while it fades out
    setOpening((count) => count + 1);
    dialog.current?.showModal();
    // Start at the title: a focused field would open the keyboard on phones
    heading.current?.focus();
    lockScroll(true);
  }

  function close() {
    dialog.current?.close();
  }

  // Only a press that starts and ends outside closes it, not selecting text in a field
  function closeFromOutside(event: MouseEvent) {
    if (pressedOutside.current && event.target === dialog.current) close();
  }

  return (
    <>
      <Button className={buttonClass} tone={buttonTone} aria-haspopup="dialog" onClick={open}>
        {buttonLabel}
      </Button>
      <dialog
        ref={dialog}
        id={id}
        className={`on-light mt-auto max-h-[calc(100dvh-32px)] w-full max-w-none flex-col bg-mist text-ink open:flex sm:m-auto sm:max-w-[680px] ${motion} ${backdrop}`}
        aria-labelledby={titleId}
        onClose={() => lockScroll(false)}
        onPointerDown={(event) => {
          pressedOutside.current = event.target === dialog.current;
        }}
        onClick={closeFromOutside}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
          <div>
            <h2 ref={heading} className="text-title outline-none" id={titleId} tabIndex={-1}>
              {title}
            </h2>
            {subtitle && <p className="text-quiet">{subtitle}</p>}
          </div>
          <button
            className="-my-1 -mr-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-edge hover:border-ink"
            type="button"
            aria-label="Close"
            onClick={close}
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <div
          key={opening}
          className="min-h-0 overflow-y-auto overscroll-contain px-5 pt-6 pb-8 sm:px-8"
          data-lenis-prevent
        >
          {children}
        </div>
        <Toasts id={id} />
      </dialog>
    </>
  );
}
