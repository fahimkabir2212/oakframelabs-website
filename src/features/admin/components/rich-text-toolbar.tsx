"use client";

import { useEditorState, type Editor } from "@tiptap/react";
import {
  BoldIcon,
  CodeIcon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  MinusIcon,
  QuoteIcon,
  Redo2Icon,
  SquareCodeIcon,
  StrikethroughIcon,
  Undo2Icon,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import { Separator } from "@/shared/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { ImageTool, LinkTool } from "./rich-text-dialogs";

type Tool = {
  label: string;
  icon: LucideIcon;
  run: (editor: Editor) => void;
  isOn?: (editor: Editor) => boolean;
  isOff?: (editor: Editor) => boolean;
};

const groups: Tool[][] = [
  [
    {
      label: "Heading",
      icon: Heading2Icon,
      run: (editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      isOn: (editor) => editor.isActive("heading", { level: 2 }),
    },
    {
      label: "Smaller heading",
      icon: Heading3Icon,
      run: (editor) => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isOn: (editor) => editor.isActive("heading", { level: 3 }),
    },
  ],
  [
    {
      label: "Bold",
      icon: BoldIcon,
      run: (editor) => editor.chain().focus().toggleBold().run(),
      isOn: (editor) => editor.isActive("bold"),
    },
    {
      label: "Italic",
      icon: ItalicIcon,
      run: (editor) => editor.chain().focus().toggleItalic().run(),
      isOn: (editor) => editor.isActive("italic"),
    },
    {
      label: "Strikethrough",
      icon: StrikethroughIcon,
      run: (editor) => editor.chain().focus().toggleStrike().run(),
      isOn: (editor) => editor.isActive("strike"),
    },
    {
      label: "Code",
      icon: CodeIcon,
      run: (editor) => editor.chain().focus().toggleCode().run(),
      isOn: (editor) => editor.isActive("code"),
    },
  ],
  [
    {
      label: "List",
      icon: ListIcon,
      run: (editor) => editor.chain().focus().toggleBulletList().run(),
      isOn: (editor) => editor.isActive("bulletList"),
    },
    {
      label: "Numbered list",
      icon: ListOrderedIcon,
      run: (editor) => editor.chain().focus().toggleOrderedList().run(),
      isOn: (editor) => editor.isActive("orderedList"),
    },
    {
      label: "Quote",
      icon: QuoteIcon,
      run: (editor) => editor.chain().focus().toggleBlockquote().run(),
      isOn: (editor) => editor.isActive("blockquote"),
    },
    {
      label: "Block of code",
      icon: SquareCodeIcon,
      run: (editor) => editor.chain().focus().toggleCodeBlock().run(),
      isOn: (editor) => editor.isActive("codeBlock"),
    },
    {
      label: "Line across",
      icon: MinusIcon,
      run: (editor) => editor.chain().focus().setHorizontalRule().run(),
    },
  ],
];

const history: Tool[] = [
  {
    label: "Undo",
    icon: Undo2Icon,
    run: (editor) => editor.chain().focus().undo().run(),
    isOff: (editor) => !editor.can().undo(),
  },
  {
    label: "Redo",
    icon: Redo2Icon,
    run: (editor) => editor.chain().focus().redo().run(),
    isOff: (editor) => !editor.can().redo(),
  },
];

const tools = [...groups.flat(), ...history];

type ToolButtonProps = {
  label: string;
  icon: LucideIcon;
  isOn?: boolean;
  isOff?: boolean;
  onClick: () => void;
};

export function ToolButton({ label, icon: Icon, isOn, isOff, onClick }: ToolButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          className="aria-pressed:bg-accent aria-pressed:text-ring"
          variant="ghost"
          size="icon-sm"
          aria-label={label}
          aria-pressed={isOn}
          disabled={isOff}
          onClick={onClick}
        >
          <Icon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

/** Client component: the buttons over the text. It stays in view in a long text. */
export function RichTextToolbar({ editor }: { editor: Editor }) {
  const states = useEditorState({
    editor,
    selector: ({ editor }) =>
      Object.fromEntries(
        tools.map(({ label, isOn, isOff }) => [
          label,
          { isOn: isOn?.(editor), isOff: isOff?.(editor) },
        ]),
      ),
  });
  const draw = ({ label, icon, run }: Tool) => (
    <ToolButton
      key={label}
      label={label}
      icon={icon}
      {...states[label]}
      onClick={() => run(editor)}
    />
  );
  const line = <Separator orientation="vertical" className="mx-1 h-5 data-vertical:self-center" />;

  return (
    <div
      className="sticky top-0 z-10 flex flex-wrap items-center gap-0.5 rounded-t-lg border-b bg-muted p-1.5"
      role="group"
      aria-label="Formatting"
    >
      {groups.map((group) => (
        <div key={group[0].label} className="flex items-center gap-0.5">
          {group.map(draw)}
          {line}
        </div>
      ))}
      <LinkTool editor={editor} />
      <ImageTool editor={editor} />
      {line}
      {history.map(draw)}
    </div>
  );
}
