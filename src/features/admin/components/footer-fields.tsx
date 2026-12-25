"use client";

import { ArrowDownIcon, ArrowUpIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useRef, useState } from "react";
import {
  footerLimits,
  linkHint,
  linkPattern,
  networks,
  profileHint,
  profilePattern,
  sitePages,
  type Footer,
  type FooterLink,
  type Network,
  type SocialLink,
} from "@/shared/config/footer";
import { Button } from "@/shared/ui/button";
import { InputField, SelectField } from "./fields";
import { FormColumns, FormSection } from "./form-parts";

/** The key stays with a row wherever it moves, and so does what was typed in it. */
type Row<T> = T & { key: string; isNew?: boolean };

const toRows = <T extends object>(items: T[]): Row<T>[] =>
  items.map((item, index) => ({ ...item, key: String(index) }));

/** A list whose rows can be added, moved and removed. onChange is called each time. */
function useRows<T extends object>(items: T[], onChange: () => void) {
  const [rows, setRows] = useState(() => toRows(items));

  function change(next: Row<T>[]) {
    setRows(next);
    onChange();
  }

  return {
    rows,
    add: (item: T) => change([...rows, { ...item, key: crypto.randomUUID(), isNew: true }]),
    remove: (index: number) => change(rows.toSpliced(index, 1)),
    move: (index: number, to: number) =>
      change(rows.toSpliced(index, 1).toSpliced(to, 0, rows[index])),
    replace: (index: number, item: Partial<T>) =>
      change(rows.with(index, { ...rows[index], ...item })),
  };
}

type RowButtonsProps = {
  /** What the buttons are about, such as "link 2". */
  what: string;
  index: number;
  count: number;
  onMove: (index: number, to: number) => void;
  /** Without it the row can't be removed. */
  onRemove?: (index: number) => void;
};

function RowButtons({ what, index, count, onMove, onRemove }: RowButtonsProps) {
  return (
    <div className="flex shrink-0">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Move ${what} up`}
        disabled={index === 0}
        onClick={() => onMove(index, index - 1)}
      >
        <ArrowUpIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Move ${what} down`}
        disabled={index === count - 1}
        onClick={() => onMove(index, index + 1)}
      >
        <ArrowDownIcon />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label={`Remove ${what}`}
        disabled={!onRemove}
        onClick={() => onRemove?.(index)}
      >
        <Trash2Icon />
      </Button>
    </div>
  );
}

type AddButtonProps = { label: string; full: boolean; onClick: () => void };

function AddButton({ label, full, onClick }: AddButtonProps) {
  return (
    <Button
      className="col-span-full self-start justify-self-start"
      type="button"
      variant="outline"
      disabled={full}
      onClick={onClick}
    >
      <PlusIcon />
      {label}
    </Button>
  );
}

type LinkGroupProps = {
  group: Row<Footer["groups"][number]>;
  index: number;
  count: number;
  onChange: () => void;
  onMove: (index: number, to: number) => void;
  onRemove: (index: number) => void;
};

/** One column of links. */
function LinkGroup({ group, index, count, onChange, onMove, onRemove }: LinkGroupProps) {
  const { rows, add, remove, move } = useRows<FooterLink>(group.links, onChange);
  const name = `groups.${index}`;
  const id = `group-${group.key}`;

  return (
    <FormSection title={`Column ${index + 1}`}>
      <div className="col-span-full flex items-end gap-2">
        <InputField
          id={`${id}-title`}
          label="Title"
          name={`${name}.title`}
          defaultValue={group.title}
          autoFocus={group.isNew}
          maxLength={40}
          required
        />
        <RowButtons
          what={`column ${index + 1}`}
          index={index}
          count={count}
          onMove={onMove}
          onRemove={onRemove}
        />
      </div>
      <ul className="col-span-full flex flex-col gap-4 @md:gap-2" aria-label="Links">
        {rows.map((link, position) => (
          <li key={link.key} className="flex items-start gap-2">
            <div className="grid min-w-0 flex-1 grid-cols-1 gap-2 @md:grid-cols-2">
              <InputField
                id={`${id}-${link.key}-label`}
                label={`Text of link ${position + 1}`}
                hideLabel
                placeholder="Text"
                name={`${name}.links.${position}.label`}
                defaultValue={link.label}
                autoFocus={link.isNew}
                maxLength={60}
                required
              />
              <InputField
                id={`${id}-${link.key}-href`}
                label={`Address of link ${position + 1}`}
                hideLabel
                placeholder="/page or https://…"
                name={`${name}.links.${position}.href`}
                defaultValue={link.href}
                pattern={linkPattern}
                title={linkHint}
                list="site-pages"
                autoComplete="off"
                maxLength={500}
                required
              />
            </div>
            <RowButtons
              what={`link ${position + 1}`}
              index={position}
              count={rows.length}
              onMove={move}
              onRemove={rows.length > 1 ? remove : undefined}
            />
          </li>
        ))}
      </ul>
      <AddButton
        label="Add link"
        full={rows.length >= footerLimits.links}
        onClick={() => add({ label: "", href: "" })}
      />
    </FormSection>
  );
}

const networkNames = Object.fromEntries(
  Object.entries(networks).map(([network, { name }]) => [network, name]),
);

function SocialLinks({ links, onChange }: { links: SocialLink[]; onChange: () => void }) {
  const { rows, add, remove, move, replace } = useRows(links, onChange);

  function addNext() {
    const isUnused = (network: string) => !rows.some((row) => row.network === network);
    const network = (Object.keys(networks) as Network[]).find(isUnused) ?? "linkedin";
    add({ network, url: "" });
  }

  return (
    <FormSection
      title="Social links"
      description="Each shows as an icon under the email address. Without any, there are no icons."
    >
      {rows.length > 0 && (
        <ul className="col-span-full flex flex-col gap-5">
          {rows.map(({ key, network, url }, index) => (
            <li key={key} className="flex flex-col gap-2">
              <div className="flex items-start gap-2">
                <SelectField
                  id={`social-${key}-network`}
                  label={`Network ${index + 1}`}
                  hideLabel
                  name={`socials.${index}.network`}
                  options={networkNames}
                  defaultValue={network}
                  onChange={(value) => replace(index, { network: value as Network })}
                />
                <RowButtons
                  what={networks[network].name}
                  index={index}
                  count={rows.length}
                  onMove={move}
                  onRemove={remove}
                />
              </div>
              <InputField
                id={`social-${key}-url`}
                label={`Address on ${networks[network].name}`}
                hideLabel
                type="url"
                name={`socials.${index}.url`}
                defaultValue={url}
                placeholder={`https://${networks[network].example}`}
                pattern={profilePattern(network)}
                title={profileHint(network)}
                autoComplete="off"
                maxLength={500}
                required
              />
            </li>
          ))}
        </ul>
      )}
      <AddButton
        label="Add social link"
        full={rows.length >= footerLimits.socials}
        onClick={addNext}
      />
    </FormSection>
  );
}

/** Client component: the texts, links and social profiles of the footer. */
export function FooterFields({ footer }: { footer: Footer }) {
  const root = useRef<HTMLDivElement>(null);
  // Tells the form, which only notices typing by itself
  const handleChange = () => root.current?.dispatchEvent(new Event("input", { bubbles: true }));
  const { rows, add, remove, move } = useRows(footer.groups, handleChange);

  return (
    <div ref={root}>
      <datalist id="site-pages">
        {sitePages.map(({ label, href }) => (
          <option key={href} value={href}>
            {label}
          </option>
        ))}
      </datalist>
      <FormColumns side={<SocialLinks links={footer.socials} onChange={handleChange} />}>
        <FormSection title="Message">
          <InputField
            id="heading"
            label="Heading"
            name="heading"
            defaultValue={footer.heading}
            maxLength={120}
            full
            required
          />
          <InputField
            id="buttonLabel"
            label="Text of the button"
            name="buttonLabel"
            defaultValue={footer.buttonLabel}
            maxLength={40}
            required
          />
          <InputField
            id="buttonHref"
            label="Link of the button"
            hint="A page such as /contact, or a full address."
            name="buttonHref"
            defaultValue={footer.buttonHref}
            pattern={linkPattern}
            title={linkHint}
            list="site-pages"
            autoComplete="off"
            maxLength={500}
            required
          />
          <InputField
            id="email"
            label="Email"
            hint="Visitors and search engines see it. Leave it empty to show none."
            name="email"
            type="email"
            defaultValue={footer.email ?? ""}
            autoComplete="off"
            maxLength={254}
            full
          />
        </FormSection>
        {rows.map((group, index) => (
          <LinkGroup
            key={group.key}
            group={group}
            index={index}
            count={rows.length}
            onChange={handleChange}
            onMove={move}
            onRemove={remove}
          />
        ))}
        <AddButton
          label="Add column"
          full={rows.length >= footerLimits.groups}
          onClick={() => add({ title: "", links: [{ label: "", href: "" }] })}
        />
      </FormColumns>
    </div>
  );
}
