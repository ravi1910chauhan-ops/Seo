"use client";

import React, { useRef, useCallback, useState, useEffect } from "react";
import {
  ListTree,
  Heading1,
  AlignLeft,
  ChevronsDownUp,
  Table,
  Image as ImageIcon,
  List,
} from "lucide-react";




import ParagraphEditor from "./ParagraphEditor";

/* ---------------------------
   Utilities
---------------------------*/
function uid() {
  return Math.random().toString(36).slice(2);
}

/* ----------------------------------------------------------
   Infinite Nesting Node Type
----------------------------------------------------------- */
type TOCNode = {
  id: string;
  title: string;
  children: TOCNode[];
};

/* ----------------------------------------------------------
   Block Types
----------------------------------------------------------- */
type Block =
  | { type: "paragraph"; html?: string; text?: string }
  | { type: "heading"; level?: number; text?: string }
  | {
    type: "image";
    url?: string;
    caption?: string;
    uploading?: boolean;
    progress?: number;
  }
  | {
    type: "list";
    style?: "bullet" | "number";
    items?: { headingHtml?: string; descriptionHtml?: string }[];
  }
  | { type: "accordion"; items: TOCNode[] }
  | { type: "table"; headers?: string[]; rows?: string[][] }
  | { type: "toc"; title?: string; items: TOCNode[] }
  | {
    type: "html";
    code?: string;
  };

/* ----------------------------------------------------------
   Props
----------------------------------------------------------- */
export default function BlockEditorDrag({
  blocks,
  setBlocks,
}: {
  blocks: Block[];
  setBlocks: React.Dispatch<React.SetStateAction<Block[]>>;
}) {
  const [editingCell, setEditingCell] = useState<{
  row: number;
  col: number;
  x: number;
  y: number;
} | null>(null);
  const dragIndex = useRef<number | null>(null);

  const isDraggingRef = useRef<boolean>(false);

  /* ----------------------------------------------------------
     Safe updater helpers (preserve references where possible)
  ----------------------------------------------------------- */
  const updateBlockAt = useCallback(
    (index: number, updater: (prev: Block) => Block) => {
      setBlocks((prev) => {
        if (index < 0 || index >= prev.length) return prev;
        const copy = [...prev];
        copy[index] = updater(copy[index]);
        return copy;
      });
    },
    [setBlocks]
  );

  const removeBlockAt = useCallback(
    (index: number) => {
      setBlocks((prev) => prev.filter((_, i) => i !== index));
    },
    [setBlocks]
  );

  const insertBlockAtEnd = useCallback(
    (block: Block) => {
      setBlocks((prev) => [...prev, block]);
    },
    [setBlocks]
  );

  const insertBlockAtPosition = useCallback(
    (position: number, block: Block) => {
      setBlocks((prev) => {
        const copy = [...prev];
        const pos = Math.min(Math.max(0, position), copy.length);
        copy.splice(pos, 0, block);
        return copy;
      });
    },
    [setBlocks]
  );

  /* ----------------------------------------------------------
     Add Block defaults
  ----------------------------------------------------------- */
  const defaults: Record<string, Block> = {
    paragraph: { type: "paragraph", html: "" }

    ,
    heading: { type: "heading", level: 2, text: "" },
    image: { type: "image", url: "", caption: "" },
    list: { type: "list", style: "bullet", items: [] },
    accordion: { type: "accordion", items: [] },
    table: {
  type: "table",
  headers: ["Column 1"],
  rows: [[""]], // one row with one empty cell
},
    toc: { type: "toc", title: "Table of Contents", items: [] },
    html: {
      type: "html",
      code: `<html>
<head>
<style>
/* CSS here */
</style>
</head>
<body>

<!-- HTML here -->

<script>
// JS here
</script>

</body>
</html>`
    }


  };

  const addBlock = useCallback(
    (type: Block["type"]) => {
      const def = defaults[type];
      if (def) insertBlockAtEnd(def);
    },
    [insertBlockAtEnd]
  );

  const addBlockAt = useCallback(
    (position: number, type: Block["type"]) => {
      const def = defaults[type];
      if (def) insertBlockAtPosition(position, def);
    },
    [insertBlockAtPosition]
  );

  /* ----------------------------------------------------------
     Drag handlers
  ----------------------------------------------------------- */
  const onDragStart = useCallback((e: React.DragEvent, idx: number) => {
    dragIndex.current = idx;
    isDraggingRef.current = true;
    e.dataTransfer.effectAllowed = "move";
    try {
      e.dataTransfer.setData("text/plain", String(idx));
    } catch {
      // ignore in some browsers
    }
  }, []);

  // Auto-scroll parameters
  const SCROLL_ZONE = 120; // px from top/bottom to start auto scroll
  const SCROLL_SPEED = 20; // px per dragOver event (tweakable)

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    // Auto-scroll when dragging near window edges
    const y = e.clientY;
    const innerH = window.innerHeight;
    if (y < SCROLL_ZONE) {
      window.scrollBy({ top: -SCROLL_SPEED, behavior: "smooth" });
    } else if (y > innerH - SCROLL_ZONE) {
      window.scrollBy({ top: SCROLL_SPEED, behavior: "smooth" });
    }
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent, idx: number) => {
      e.preventDefault();
      const from = dragIndex.current;
      if (from === null || from === idx) {
        dragIndex.current = null;
        isDraggingRef.current = false;
        return;
      }
      setBlocks((prev) => {
        const copy = [...prev];
        const [moved] = copy.splice(from, 1);
        copy.splice(idx, 0, moved);
        return copy;
      });
      dragIndex.current = null;
      isDraggingRef.current = false;
    },
    [setBlocks]
  );

  const onDragEnd = useCallback(() => {
    dragIndex.current = null;
    isDraggingRef.current = false;
  }, []);

  /* ----------------------------------------------------------
     Image upload helper
  ----------------------------------------------------------- */
  async function uploadFileAndSet(file: File, blockIndex: number) {
    const form = new FormData();
    form.append("file", file);

    // show loading
    updateBlockAt(blockIndex, (prev) => ({
      ...(prev as any),
      uploading: true,
      progress: 10,
    }));

    try {
      const xhr = new XMLHttpRequest();

      xhr.open("POST", "/api/upload");

      // progress listener
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          updateBlockAt(blockIndex, (prev) => ({
            ...(prev as any),
            progress: percent,
          }));
        }
      };

      xhr.onload = () => {
        const res = JSON.parse(xhr.responseText);

        if (res?.success) {
          updateBlockAt(blockIndex, (prev) => ({
            ...(prev as any),
            url: res.url,
            uploading: false,
            progress: 100,
          }));
        } else {
          alert("Upload failed: " + res.error);
          updateBlockAt(blockIndex, (prev) => ({
            ...(prev as any),
            uploading: false,
          }));
        }
      };

      xhr.onerror = () => {
        alert("Upload failed");
        updateBlockAt(blockIndex, (prev) => ({
          ...(prev as any),
          uploading: false,
        }));
      };

      xhr.send(form);
    } catch (err) {
      console.error(err);
      alert("Upload failed.");
      updateBlockAt(blockIndex, (prev) => ({
        ...(prev as any),
        uploading: false,
      }));
    }
  }


  /* ===========================================================
     AccordionNode — recursive component for infinite nesting
     LAZY RENDERING: children are NOT mounted until the node is expanded.
  ============================================================*/
  function AccordionNode({
    node,
    onNodeChange,
    onNodeDelete,
    depth = 0,
  }: {
    node: TOCNode;
    onNodeChange: (n: TOCNode) => void;
    onNodeDelete: () => void;
    depth?: number;
  }) {
    // Default collapsed to avoid mounting children automatically.
    const [open, setOpen] = useState<boolean>(false);

    // Optionally track whether children were ever mounted to avoid re-mount costs,
    // but we still unmount when closed to free memory. (Here we won't keep mounted)
    // const [mountedChildren, setMountedChildren] = useState<boolean>(false);

    const addChild = () =>
      onNodeChange({
        ...node,
        children: [...node.children, { id: uid(), title: "", children: [] }],
      });

    const updateChildAt = (childIndex: number, updater: (c: TOCNode) => TOCNode) => {
      const newChildren = node.children.map((c, i) => (i === childIndex ? updater(c) : c));
      onNodeChange({ ...node, children: newChildren });
    };

    const removeChildAt = (childIndex: number) => {
      onNodeChange({
        ...node,
        children: node.children.filter((_, i) => i !== childIndex),
      });
    };

    return (
      <div className="border border-black/10 hover:border-green-500 transition-colors p-4 rounded-lg bg-white">
        {/* Header Row (Click to toggle) */}
        <div
          className="flex justify-between items-center cursor-pointer select-none"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="font-medium text-lg">
            {open ? "▼" : "▶"} {node.title || "Untitled"}
          </span>

          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Level {depth + 1}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNodeDelete();
              }}
              className="text-sm px-3 py-1 border border-black/20 hover:border-red-500 text-black/70 hover:text-red-600 rounded transition-colors"
            >
              Delete
            </button>
          </div>
        </div>

        {/* Content (only mounted when open) */}
        {open && (
          <div className="ml-6 mt-3 space-y-3">
            <input
              className="border border-black/20 hover:border-green-500 focus:border-green-500 focus:outline-none p-2 w-full rounded transition-colors"
              placeholder="Section title"
              value={node.title}
              onChange={(e) => {
                const newNode = { ...node };
                newNode.title = e.target.value;
                onNodeChange(newNode);
              }}
            />

            {/* Render children only when open — lazy rendering */}
            {node.children.map((child, ci) => (
              <AccordionNode
                key={child.id}
                node={child}
                depth={depth + 1}
                onNodeChange={(n) => updateChildAt(ci, () => n)}
                onNodeDelete={() => removeChildAt(ci)}
              />
            ))}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={addChild}
                className="text-sm px-3 py-1 border border-black/20 hover:border-green-500 rounded transition-colors"
              >
                + Sub-section
              </button>

              <button
                type="button"
                onClick={() => {
                  // quick add sibling (handled by parent if needed). This placeholder prevents auto expand on add.
                  addChild();
                }}
                className="text-sm px-3 py-1 border border-black/20 hover:border-blue-500 rounded transition-colors"
              >
                + Sub-section (silent)
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }
  /* ===========================================================
     HTML BLOCK
  ============================================================*/

  function HtmlBlockEditor({ block, index, updateBlockAt }: any) {
    const [code, setCode] = useState(block.code || "");

    return (
      <div className="space-y-3">
        <h3 className="font-semibold text-lg">HTML / CSS / JS Block</h3>

        <textarea
          className="w-full h-80 p-4 border rounded-lg font-mono text-sm"
          value={code}
          onChange={(e) => {
            const val = e.target.value;
            setCode(val);
            updateBlockAt(index, (prev: any) => ({
              ...prev,
              code: val,
            }));
          }}
          placeholder={`<html>
<head>
<style>
/* CSS here */
</style>
</head>
<body>

<!-- HTML here -->

<script>
// JS here
</script>

</body>
</html>`}
        />
      </div>
    );
  }

  /* ===========================================================
     Mini Add-Block Menu (popup)
  ============================================================*/
  function AddBlockHereMenu({
    onSelect,
    onClose,
  }: {
    onSelect: (t: Block["type"]) => void;
    onClose: () => void;
  }) {
    const menu = [
      { t: "heading", label: "Heading", icon: <Heading1 size={16} /> },
      { t: "paragraph", label: "Paragraph", icon: <AlignLeft size={16} /> },
      { t: "image", label: "Image", icon: <ImageIcon size={16} /> },
      { t: "list", label: "List", icon: <List size={16} /> },
      { t: "table", label: "Table", icon: <Table size={16} /> },
      { t: "accordion", label: "Accordion", icon: <ChevronsDownUp size={16} /> },
      { t: "toc", label: "Table of Contents", icon: <ListTree size={16} /> },
      { t: "html", label: "HTML / Code", icon: <AlignLeft size={16} /> },

    ];



    return (
      <div className="absolute z-50 bg-white border border-gray-300 rounded-xl shadow-lg p-2 w-56">
        {menu.map((m) => (
          <button
            key={m.t}
            className="flex items-center gap-2 w-full px-3 py-2 hover:bg-gray-100 rounded-lg text-left"
            onClick={() => {
              onSelect(m.t as Block["type"]);
              onClose();
            }}
          >
            {m.icon}
            <span>{m.label}</span>
          </button>
        ))}
      </div>
    );
  }

  /* ===========================================================
     Add-Here Button with popup
  ============================================================*/
  function AddBlockButton({ index }: { index: number }) {
    const [open, setOpen] = useState<boolean>(false);

    // close on outside click
    useEffect(() => {
      function onDoc(e: MouseEvent) {
        const target = e.target as Node;
        // close if clicked outside any open menu
        // We keep it simple: close all menus on first document click
        setOpen(false);
      }
      if (open) {
        document.addEventListener("click", onDoc);
        return () => document.removeEventListener("click", onDoc);
      }
    }, [open]);

    return (
      <div className="relative flex justify-center my-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setOpen((o) => !o);
          }}
          className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:border-blue-500 transition"
        >
          + Add Block Here
        </button>

        {open && (
          <div style={{ top: "calc(100% + 8px)" }} className="absolute">
            <AddBlockHereMenu
              onSelect={(type) => addBlockAt(index, type)}
              onClose={() => setOpen(false)}
            />
          </div>
        )}
      </div>
    );
  }

  /* ===========================================================
     Draggable Sidebar (memoized)
  ============================================================*/
  const SidebarButtons = [
    { t: "toc", label: "Table of Contents", icon: <ListTree size={18} /> },
    { t: "heading", label: "Heading", icon: <Heading1 size={18} /> },
    { t: "paragraph", label: "Paragraph", icon: <AlignLeft size={18} /> },
    { t: "accordion", label: "Accordion", icon: <ChevronsDownUp size={18} /> },
    { t: "table", label: "Table", icon: <Table size={18} /> },
    { t: "image", label: "Image", icon: <ImageIcon size={18} /> },
    { t: "list", label: "List", icon: <List size={18} /> },
    { t: "html", label: "HTML / Code", icon: <AlignLeft size={18} /> },
  ] as const;

  const DraggableSidebar = React.memo(function DraggableSidebar({
    onAdd,
  }: {
    onAdd: (t: Block["type"]) => void;
  }) {
    const panelRef = useRef<HTMLDivElement | null>(null);
    const posRef = useRef({ left: 0, top: 120 });
    const [, forceUpdate] = React.useReducer((x) => x + 1, 0);

    useEffect(() => {
      posRef.current.left = Math.max(20, window.innerWidth - 280);
      forceUpdate();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const onPointerDown = (e: React.PointerEvent) => {
      const startX = e.clientX;
      const startY = e.clientY;
      const startLeft = posRef.current.left;
      const startTop = posRef.current.top;

      const move = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        posRef.current.left = Math.min(Math.max(10, startLeft + dx), window.innerWidth - 260);
        posRef.current.top = Math.min(Math.max(10, startTop + dy), window.innerHeight - 200);
        forceUpdate();
      };

      const up = () => {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", up);
      };

      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up);
    };

    return (
      <div
        ref={panelRef}
        onPointerDown={onPointerDown}
        className="hidden lg:flex flex-col gap-2 w-[240px] p-5 bg-white border-2 border-black/10 rounded-xl shadow-sm cursor-grab active:cursor-grabbing z-[999]"
        style={{
          position: "fixed",
          left: posRef.current.left,
          top: posRef.current.top,
        }}
      >
        <h3 className="font-bold text-lg mb-3 select-none">Add Blocks</h3>

        {SidebarButtons.map((b) => (
          <button
            key={b.t}
            type="button"
            onClick={() => onAdd(b.t as Block["type"])}
            className="w-full text-left px-4 py-3 bg-white border-2 border-black/10 hover:border-green-500 rounded-lg hover:shadow-md flex items-center gap-3"
          >
            <span className="w-6 text-center">{b.icon}</span>
            <span>{b.label}</span>
          </button>
        ))}
      </div>
    );
  });

  const stableAddBlock = useCallback((t: Block["type"]) => addBlock(t), [addBlock]);
  // =========================
// TABLE NORMALIZER EFFECT
// =========================
useEffect(() => {
  setBlocks((prev) => {
    let updated = false;

    const next = prev.map((block) => {
      if (block.type !== "table") return block;

      let headers = Array.isArray(block.headers) ? block.headers : [];
      let rows = Array.isArray(block.rows) ? block.rows : [];

      // Case 1: completely empty table
      if (headers.length === 0 && rows.length === 0) {
        updated = true;
        return {
          ...block,
          headers: ["Column 1"],
          rows: [[""]],
        };
      }

      // Case 2: headers exist but no rows
      if (headers.length > 0 && rows.length === 0) {
        updated = true;
        return {
          ...block,
          rows: [headers.map(() => "")],
        };
      }

      // Case 3: fix mismatched row lengths
      const correctedRows = rows.map((r) => {
        if (!Array.isArray(r)) return headers.map(() => "");

        const diff = headers.length - r.length;
        if (diff > 0) {
          return [...r, ...Array(diff).fill("")];
        }

        return r.slice(0, headers.length);
      });

      if (JSON.stringify(rows) !== JSON.stringify(correctedRows)) {
        updated = true;
        return { ...block, rows: correctedRows };
      }

      return block;
    });

    return updated ? next : prev;
  });
}, [blocks.length]);

  /* ===========================================================
        Render
  ============================================================*/
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Block Editor</h1>
          <p className="text-black/60">Drag and drop blocks to build your content</p>
        </div>

        <div className="relative w-full flex gap-6 lg:pr-[280px]">
          <DraggableSidebar onAdd={stableAddBlock} />

          {/* Mobile toolbar */}
          <div className="lg:hidden flex gap-2 flex-wrap mb-6 p-3 bg-white border-2 border-black/10 sticky top-4 z-50 rounded-xl shadow-md">
            {SidebarButtons.map((b) => (
              <button
                key={b.t}
                type="button"
                onClick={() => addBlock(b.t as Block["type"])}
                className="px-4 py-2 bg-white border-2 border-black/10 hover:border-green-500 rounded-lg transition-colors font-bold"
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* Main editor area */}
          <div className="flex-1 space-y-4">
            {blocks.length === 0 && (
              <div className="p-12 bg-white border-2 border-dashed border-black/10 rounded-xl text-center">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold mb-2">No blocks yet</h3>
                <p className="text-black/60">Add blocks from the sidebar to get started</p>
                <div className="mt-6">
                  <div className="flex justify-center">
                    <button
                      onClick={() => addBlock("paragraph")}
                      className="px-5 py-2 bg-white border border-gray-300 rounded-lg"
                    >
                      + Add a Paragraph
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Add-here button at very top */}
            <AddBlockButton index={0} />

            {blocks.map((block, i) => (
              <React.Fragment key={i}>
                {/* Block card */}
                <div
                  draggable
                  onDragStart={(e) => onDragStart(e, i)}
                  onDragOver={onDragOver}
                  onDrop={(e) => onDrop(e, i)}
                  onDragEnd={onDragEnd}
                  className="border-2 border-black/10 hover:border-green-500 rounded-xl p-5 bg-white hover:shadow-sm"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="cursor-move">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-black/40">
                          <circle cx="4" cy="3" r="1.5" fill="currentColor" />
                          <circle cx="12" cy="3" r="1.5" fill="currentColor" />
                          <circle cx="4" cy="8" r="1.5" fill="currentColor" />
                          <circle cx="12" cy="8" r="1.5" fill="currentColor" />
                          <circle cx="4" cy="13" r="1.5" fill="currentColor" />
                          <circle cx="12" cy="13" r="1.5" fill="currentColor" />
                        </svg>
                      </div>
                      <span className="w-2 h-8 bg-green-500 rounded-full"></span>
                      <strong className="capitalize text-lg font-semibold">{block.type}</strong>
                    </div>
                    <button
                      className="px-3 py-1 border-2 border-black/10 hover:border-red-500 text-black/70 hover:text-red-600 text-sm rounded-lg transition-colors"
                      onClick={() => removeBlockAt(i)}
                    >
                      Delete
                    </button>
                  </div>

                  {/* Paragraph */}
                  {block.type === "paragraph" && (
                    <ParagraphEditor
                      value={block.html || block.text || ""}   // <--- FIX
                      onChange={(html) =>
                        updateBlockAt(i, (prev) => ({
                          ...(prev as any),
                          html,
                          text: undefined, // remove old text field
                        }))
                      }
                    />
                  )}


                  {block.type === "html" && (
                    <HtmlBlockEditor block={block} index={i} updateBlockAt={updateBlockAt} />
                  )}




                  {/* Heading */}
                  {block.type === "heading" && (
                    <div className="space-y-3">
                      <select
                        className="border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-2 rounded-lg transition-colors"
                        value={(block.level ?? 2).toString()}
                        onChange={(e) => updateBlockAt(i, (prev) => ({ ...(prev as any), level: Number(e.target.value) } as Block))}
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>Heading {n}</option>
                        ))}
                      </select>

                      <input
                        className="w-full border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-3 rounded-lg transition-colors text-xl font-semibold"
                        value={block.text ?? ""}
                        onChange={(e) => updateBlockAt(i, (prev) => ({ ...(prev as any), text: e.target.value } as Block))}
                        placeholder="Enter heading text..."
                      />
                    </div>
                  )}

                  {/* Image */}
                  {block.type === "image" && (
                    <div className="space-y-3">
                      {/* IMAGE BLOCK */}
                      {block.type === "image" && (
                        <div className="space-y-3">

                          {/* Upload UI */}
                          {!block.url ? (
                            <label className="block cursor-pointer">
                              <div className="border-2 border-dashed border-black/10 hover:border-green-500 p-12 rounded-xl text-center transition-colors bg-gray-50 hover:bg-white">
                                <div className="text-5xl mb-3">📷</div>
                                <p className="font-semibold">Click to upload image</p>
                                <p className="text-sm text-black/60 mt-1">or drag and drop</p>
                              </div>

                              <input
                                className="hidden"
                                type="file"
                                accept="
            image/png,
            image/jpeg,
            image/jpg,
            image/webp,
            image/svg+xml,
            image/gif,
            image/heic,
            image/heif,
            image/*"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) uploadFileAndSet(f, i);
                                }}
                              />
                            </label>
                          ) : (
                            <div className="relative group">
                              <img
                                src={block.url}
                                alt={block.caption || "image"}
                                className="rounded-xl w-full border-2 border-black/10"
                              />

                              {/* Remove Button */}
                              <button
                                className="absolute top-3 right-3 bg-white border-2 border-black/10 hover:border-red-500 text-black/70 hover:text-red-600 px-3 py-2 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                onClick={() =>
                                  updateBlockAt(i, (prev) => ({ ...(prev as any), url: "" }))
                                }
                              >
                                Remove
                              </button>
                            </div>
                          )}

                          {/* Caption (also used as alt text) */}
                          <input
                            className="border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-3 w-full rounded-lg transition-colors"
                            value={block.caption ?? ""}
                            onChange={(e) =>
                              updateBlockAt(i, (prev) => ({
                                ...(prev as any),
                                caption: e.target.value,
                              }))
                            }
                            placeholder="Image caption (also used as alt text)"
                          />
                        </div>
                      )}


                      <input
                        className="border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-3 w-full rounded-lg transition-colors"
                        value={block.caption ?? ""}
                        onChange={(e) => updateBlockAt(i, (prev) => ({ ...(prev as any), caption: e.target.value } as Block))}
                        placeholder="Add a caption..."
                      />
                    </div>
                  )}

                  {block.type === "list" && (
                    <div className="space-y-4">

                      {/* Make old data compatible WITHOUT mutating state */}
                      {(() => {
                        return null; // no UI render
                      })()}

                      {(() => {
                        var derivedItems = (block.items ?? []).map((item: any) => ({
                          headingHtml:
                            item.headingHtml ??
                            (item.heading ? `<p>${item.heading}</p>` : ""),
                          descriptionHtml:
                            item.descriptionHtml ??
                            (item.description ? `<p>${item.description}</p>` : ""),
                        }));

                        return (
                          <>
                            {/* List style selector */}
                            <select
                              className="border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-2 rounded-lg transition"
                              value={block.style ?? "bullet"}
                              onChange={(e) =>
                                updateBlockAt(i, (prev) => ({
                                  ...(prev as any),
                                  style: e.target.value as any,
                                }))
                              }
                            >
                              <option value="bullet">Bullet List</option>
                              <option value="number">Numbered List</option>
                            </select>

                            {/* Render Items */}
                            {derivedItems.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-4 border-2 border-black/10 hover:border-green-500 rounded-xl transition bg-white space-y-4"
                              >
                                {/* Heading
                                // <div>
                                //   <label className="block text-sm mb-1 font-medium">
                                //     Heading (optional)
                                //   </label>
                                //   <ParagraphEditor
                                //     value={item.headingHtml || ""}
                                //     onChange={(html) =>
                                //       updateBlockAt(i, (prev) => {
                                //         const items = [...((prev as any).items || [])];
                                //         items[idx] = {
                                //           ...(items[idx] || {}),
                                //           headingHtml: html,
                                //         };
                                //         return { ...(prev as any), items };
                                //       })
                                //     }
                                //   />
                                // </div> */}

                                {/* Description */}
                                <div>
                                  <label className="block text-sm mb-1 font-medium">
                                    Description
                                  </label>
                                  <ParagraphEditor
                                    value={item.descriptionHtml || ""}
                                    onChange={(html) =>
                                      updateBlockAt(i, (prev) => {
                                        const items = [...((prev as any).items || [])];
                                        items[idx] = {
                                          ...(items[idx] || {}),
                                          descriptionHtml: html,
                                        };
                                        return { ...(prev as any), items };
                                      })
                                    }
                                  />
                                </div>

                                {/* Delete */}
                                <button
                                  onClick={() =>
                                    updateBlockAt(i, (prev) => {
                                      const items = [...((prev as any).items || [])].filter(
                                        (_, j) => j !== idx
                                      );
                                      return { ...(prev as any), items };
                                    })
                                  }
                                  className="px-3 py-1 border-2 border-black/10 hover:border-red-500 hover:text-red-600 rounded-lg transition"
                                >
                                  Delete Item
                                </button>
                              </div>
                            ))}

                            {/* Add Item */}
                            <button
                              onClick={() =>
                                updateBlockAt(i, (prev) => ({
                                  ...(prev as any),
                                  items: [
                                    ...((prev as any).items || []),
                                    { headingHtml: "", descriptionHtml: "" },
                                  ],
                                }))
                              }
                              className="px-4 py-2 border-2 border-black/10 hover:border-green-500 rounded-lg transition bg-white"
                            >
                              + Add Item
                            </button>
                          </>
                        );
                      })()}
                    </div>
                  )}




                  {/* Accordion */}
                  {block.type === "accordion" && (
                    <div className="space-y-3">
                      {block.items.map((node, idx) => (
                        <div key={node.id}>
                          <AccordionNode
                            node={node}
                            onNodeChange={(n) =>
                              updateBlockAt(i, (prev) => {
                                const items = [...(prev as any).items];
                                items[idx] = n;
                                return { ...(prev as any), items } as Block;
                              })
                            }
                            onNodeDelete={() =>
                              updateBlockAt(i, (prev) => {
                                const items = [...(prev as any).items].filter((_, j) => j !== idx);
                                return { ...(prev as any), items } as Block;
                              })
                            }
                          />
                        </div>
                      ))}

                      <button
                        onClick={() =>
                          updateBlockAt(i, (prev) => ({
                            ...(prev as any),
                            items: [...((prev as any).items || []), { id: uid(), title: "", children: [] }],
                          } as Block))
                        }
                        className="px-4 py-2 bg-white border-2 border-black/10 hover:border-green-500 rounded-lg transition-colors"
                      >
                        + Add Root Section
                      </button>
                    </div>
                  )}

{/* ============================================================
    TABLE BLOCK
============================================================ */}
{block.type === "table" && (
  <div className="space-y-4">

    {/* ============================================================
        TABLE - WRAPPER
    ============================================================= */}
    <div className="overflow-x-auto rounded-xl border border-gray-300 bg-white shadow-sm">
      <table className="min-w-full border-collapse">

        {/* ============================================================
            TABLE - HEADER ROW
        ============================================================= */}
<thead>
  <tr>
    {(block.headers ?? []).map((header: string, hi: number) => (
      <th
        key={hi}
        className="border-b border-gray-300 bg-gray-50 px-4 py-3 text-left relative group"
      >
        <input
          value={header}
          placeholder={`Header ${hi + 1}`}
          onChange={(e) =>
            updateBlockAt(i, (prev: any) => {
              const headers = [...(prev.headers ?? [])];
              headers[hi] = e.target.value;
              return { ...prev, headers };
            })
          }
          className="w-full bg-transparent font-semibold focus:outline-none"
        />

        <button
          onClick={() =>
            updateBlockAt(i, (prev: any) => {
              const headers = (prev.headers ?? []).filter(
                (_: string, j: number) => j !== hi
              );

              let rows = (prev.rows ?? []).map((r: string[]) =>
                r.filter((_: any, j: number) => j !== hi)
              );

              if (headers.length === 0) {
                return {
                  ...prev,
                  headers: ["Column 1"],
                  rows: [[""]],
                };
              }

              return { ...prev, headers, rows };
            })
          }
          className="absolute -right-2 -top-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition"
        >
          ✕
        </button>
      </th>
    ))}

    <th className="bg-gray-50 px-4 py-3">
      <button
        onClick={() =>
          updateBlockAt(i, (prev: any) => {
            const headers = [...(prev.headers ?? []), `Column ${(prev.headers ?? []).length + 1}`];
            const rows = (prev.rows ?? []).map((r: string[]) => [...r, ""]);
            return { ...prev, headers, rows };
          })
        }
        className="text-blue-600 font-medium hover:underline"
      >
        + Column
      </button>
    </th>
  </tr>
</thead>


        {/* ============================================================
            TABLE - BODY
        ============================================================= */}
        <tbody>
          {block.rows!.map((row: string[], ri: number) => (
            <tr key={ri} className="group">
              {/* ---------- EACH CELL ---------- */}
              {row.map((cell: string, ci: number) => (
                <td
                  key={ci}
                  className="border-b border-gray-200 px-4 py-2 align-top cursor-pointer"
                  onClick={(e) => {
                    const rect = (e.target as HTMLElement).getBoundingClientRect();
                    setEditingCell({
                      row: ri,
                      col: ci,
                      x: rect.left,
                      y: rect.top,
                    });
                  }}
                >

                  {/* ---------- CELL EDITOR MODE ---------- */}
                  {editingCell?.row === ri && editingCell.col === ci ? (
                    <div className="p-0">

                      <ParagraphEditor
                        value={cell || ""}
                        onChange={(html) =>
                          updateBlockAt(i, (prev: any) => {
                            const rows = [...prev.rows!];
                            rows[ri] = [...rows[ri]];
                            rows[ri][ci] = html;
                            return { ...prev, rows };
                          })
                        }
                      />

                      {/* Close editor */}
                      <button
                        onClick={() => setEditingCell(null)}
                        className="text-xs text-blue-600 underline mt-1"
                      >
                        Done
                      </button>
                    </div>
                  ) : (

                    /* ---------- DISPLAY CELL CONTENT ---------- */
                    <div
  className="min-h-[24px] prose max-w-none prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-black"
  dangerouslySetInnerHTML={{ __html: cell || "" }}
/>

                  )}

                </td>
              ))}

              {/* ---------- DELETE ROW BUTTON ---------- */}
              <td className="px-4 py-2 text-right">
                <button
                  onClick={() =>
                    updateBlockAt(i, (prev: any) => {
                      const rows = prev.rows!.filter((_: any, j: number) => j !== ri);

                      return {
                        ...prev,
                        rows:
                          rows.length > 0
                            ? rows
                            : [prev.headers!.map(() => "")], // fallback row
                      };
                    })
                  }
                  className="text-red-500 opacity-0 group-hover:opacity-100 transition text-sm"
                >
                  ✕ Row
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* ============================================================
        TABLE - ADD ROW BUTTON
    ============================================================= */}
    <button
      onClick={() =>
        updateBlockAt(i, (prev: any) => {
          const newRow = prev.headers!.map(() => "");
          return { ...prev, rows: [...prev.rows!, newRow] };
        })
      }
      className="px-4 py-2 bg-white border border-gray-300 
                 hover:border-blue-500 rounded-lg text-gray-700 
                 font-medium transition"
    >
      + Add Row
    </button>

  </div>
)}





                  {/* TOC (Table of Contents) - same edit UI as Accordion */}
                  {block.type === "toc" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <input
                          className="w-full border-2 border-black/10 hover:border-green-500 focus:border-green-500 focus:outline-none p-2 rounded-lg transition-colors font-semibold"
                          value={block.title ?? "Table of Contents"}
                          onChange={(e) =>
                            setBlocks((prev) => {
                              const copy = [...prev];
                              const updated = { ...(copy[i] as any) };
                              updated.title = e.target.value;
                              copy[i] = updated;
                              return copy;
                            })
                          }
                          placeholder="TOC Title"
                        />
                        <button
                          onClick={() =>
                            updateBlockAt(i, (prev) => ({
                              ...(prev as any),
                              items: [...((prev as any).items || []), { id: uid(), title: "", children: [] }],
                            } as Block))
                          }
                          className="px-3 py-2 bg-white border-2 border-black/10 hover:border-green-500 rounded-lg transition-colors"
                        >
                          + Add TOC Entry
                        </button>
                      </div>

                      {(block.items ?? []).map((node, idx) => (
                        <div key={node.id}>
                          <AccordionNode
                            node={node}
                            onNodeChange={(n) =>
                              updateBlockAt(i, (prev) => {
                                const items = [...(prev as any).items];
                                items[idx] = n;
                                return { ...(prev as any), items } as Block;
                              })
                            }
                            onNodeDelete={() =>
                              updateBlockAt(i, (prev) => {
                                const items = [...(prev as any).items].filter((_, j) => j !== idx);
                                return { ...(prev as any), items } as Block;
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add-here button between blocks */}
                <AddBlockButton index={i + 1} />
              </React.Fragment>
            ))}

            {/* final add at bottom */}
            <div className="flex justify-center mt-4">
              <AddBlockButton index={blocks.length} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
