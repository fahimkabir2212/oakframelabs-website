"use client";

import {
  createContext,
  use,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type FormEvent,
} from "react";
import { fieldProblem, isField } from "./field-problem";
import { showToast } from "./toasts";

/** What is wrong, by the id of the field. */
type Problems = Record<string, string | undefined>;

const FormState = createContext<{ problems: Problems; busy: boolean }>({
  problems: {},
  busy: false,
});

/** What is wrong with this field, if anything. */
export const useProblem = (id: string) => use(FormState).problems[id];

/** Whether the form around this is being sent. */
export const useFormBusy = () => use(FormState).busy;

/** What an API answers when it refuses: a message, and which fields it is about. */
export type Refusal = { error?: string; fields?: Record<string, string> };

type CheckedFormProps = Omit<ComponentProps<"form">, "onSubmit" | "onChange" | "noValidate"> & {
  /**
   * Sends the form once all fields are right. Returns what the server refused. `button` is the
   * one that was pressed.
   */
  onSend: (form: HTMLFormElement, button?: HTMLElement | null) => Promise<Refusal | void>;
};

/**
 * Client component: a form that checks its fields before it sends them. It shows what is
 * wrong under each field, and goes to the first one. The server checks everything again;
 * what only the server can know ends up under the field too, or in a toast.
 */
export function CheckedForm({ onSend, children, ...props }: CheckedFormProps) {
  const [problems, setProblems] = useState<Problems>({});
  const [busy, setBusy] = useState(false);
  const sending = useRef(false);

  /** Shows the problems and goes to the first field with one. */
  function show(form: HTMLFormElement, found: Problems) {
    setProblems(found);
    const first = [...form.elements].find((element) => found[element.id]);
    if (first instanceof HTMLElement) first.focus();
    return Boolean(first);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const { submitter } = event.nativeEvent as SubmitEvent;
    const fields = [...form.elements].filter(isField);
    if (show(form, Object.fromEntries(fields.map((field) => [field.id, fieldProblem(field)]))))
      return;

    sending.current = true;
    setBusy(true);
    const refusal = await onSend(form, submitter);
    sending.current = false;
    setBusy(false);
    if (!refusal) return;
    const refused = fields.filter(({ name }) => refusal.fields?.[name]);
    if (
      !show(form, Object.fromEntries(refused.map(({ id, name }) => [id, refusal.fields?.[name]])))
    )
      showToast(refusal.error ?? "", { failed: true, from: form });
  }

  /** A field that was wrong is checked again when it changes, or the one that it repeats. */
  function handleChange({ target }: ChangeEvent<HTMLFormElement>) {
    const changed: Element = target;
    if (!isField(changed)) return;
    const again = [...(changed.form?.elements ?? [])]
      .filter(isField)
      .filter((field) => field === changed || field.dataset.repeats === changed.name)
      .filter(({ id }) => problems[id]);
    if (again.length > 0)
      setProblems({
        ...problems,
        ...Object.fromEntries(again.map((field) => [field.id, fieldProblem(field)])),
      });
  }

  return (
    <form {...props} noValidate onSubmit={handleSubmit} onChange={handleChange}>
      <FormState value={{ problems, busy }}>{children}</FormState>
    </form>
  );
}
