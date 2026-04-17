"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

// Extensions
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Blockquote from "@tiptap/extension-blockquote";
import HorizontalRule from "@tiptap/extension-horizontal-rule";
import TextAlign from "@tiptap/extension-text-align";
import Highlight from "@tiptap/extension-highlight";

// List extensions
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";

interface Props {
  value?: string;
  onChange: (html: string) => void;
}

export default function ParagraphEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
        bulletList: false,
        orderedList: false,
        listItem: false,
      }),

      // Required list extensions
      BulletList,
      OrderedList,
      ListItem,

      Underline,
      Blockquote,
      HorizontalRule,
      Highlight,

      // Link extension MUST be added properly
      Link.configure({
        openOnClick: true,
        autolink: false,
        linkOnPaste: true,
      }),

      TextAlign.configure({
        types: ["paragraph", "heading"],
      }),
    ],

    content: value || "",
    immediatelyRender: false,

    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return null;

  return (
    <div className="space-y-3">

      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 p-2 border rounded-lg bg-white shadow-sm">

        <button onClick={() => editor.chain().focus().toggleBold().run()} className="px-2 py-1 border rounded font-bold">B</button>

        <button onClick={() => editor.chain().focus().toggleItalic().run()} className="px-2 py-1 border rounded italic">I</button>

        <button onClick={() => editor.chain().focus().toggleUnderline().run()} className="px-2 py-1 border rounded underline">U</button>

        <button onClick={() => editor.chain().focus().toggleHighlight().run()} className="px-2 py-1 border rounded">Highlight</button>

        <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className="px-2 py-1 border rounded">“”</button>

        <button onClick={() => editor.chain().focus().setHorizontalRule().run()} className="px-2 py-1 border rounded">─</button>

        {/* Alignment */}
        <button onClick={() => editor.chain().focus().setTextAlign("left").run()} className="px-2 py-1 border rounded">L</button>
        <button onClick={() => editor.chain().focus().setTextAlign("center").run()} className="px-2 py-1 border rounded">C</button>
        <button onClick={() => editor.chain().focus().setTextAlign("right").run()} className="px-2 py-1 border rounded">R</button>

        {/* Bullet List */}
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className="px-2 py-1 border rounded">
          • List
        </button>

        {/* Number List */}
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className="px-2 py-1 border rounded">
          1. List
        </button>

        {/* ⭐ Add Link */}
        <button
          onClick={() => {
            const url = prompt("Enter URL:");
            if (!url) return;
            editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
          }}
          className="px-2 py-1 border rounded text-blue-600"
        >
          Link
        </button>

        {/* ⭐ Remove Link */}
        <button
          onClick={() => editor.chain().focus().unsetLink().run()}
          className="px-2 py-1 border rounded text-red-600"
        >
          Unlink
        </button>

      </div>

      {/* Editor */}
      <div
        className="border border-gray-300 rounded-md min-h-[140px] cursor-text"
        onClick={() => editor.chain().focus().run()}
      >
        <EditorContent editor={editor} className="p-3 min-h-[140px] focus:outline-none" />
      </div>
    </div>
  );
}
