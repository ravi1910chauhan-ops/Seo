"use client";

import { useState } from "react";

export default function BlockEditor({ blocks, setBlocks }: any) {

  function updateBlock(index: number, update: any) {
    const updated = [...blocks];
    updated[index] = { ...updated[index], ...update };
    setBlocks(updated);
  }

  function deleteBlock(index: number) {
    const updated = blocks.filter((_: any, i: number) => i !== index);
    setBlocks(updated);
  }

  return (
    <div className="space-y-6">
      {blocks.map((block: any, index: number) => (
        <div key={index} className="border p-4 rounded bg-white shadow-sm">

          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold capitalize">{block.type}</h3>

            <button
              onClick={() => deleteBlock(index)}
              className="text-red-600 text-sm underline"
            >
              Delete
            </button>
          </div>

          {/* Paragraph Block */}
          {block.type === "paragraph" && (
            <textarea
              className="border p-2 w-full min-h-[120px]"
              placeholder="Paragraph text..."
              value={block.text || ""}
              onChange={(e) => updateBlock(index, { text: e.target.value })}
            />
          )}

          {/* Heading Block */}
          {block.type === "heading" && (
            <input
              className="border p-2 w-full"
              placeholder="Heading text..."
              value={block.text || ""}
              onChange={(e) => updateBlock(index, { text: e.target.value })}
            />
          )}

          {/* Image Block */}
          {block.type === "image" && (
            <>
              <input
                className="border p-2 w-full mb-2"
                placeholder="Image URL"
                value={block.url || ""}
                onChange={(e) => updateBlock(index, { url: e.target.value })}
              />
              <input
                className="border p-2 w-full"
                placeholder="Caption (optional)"
                value={block.caption || ""}
                onChange={(e) => updateBlock(index, { caption: e.target.value })}
              />
            </>
          )}

          {/* ---------------- LIST BLOCK ---------------- */}
          {block.type === "list" && (
            <div className="space-y-4">

              {/* List Style Selector */}
              <div>
                <label className="block font-semibold mb-1">List Style</label>
                <select
                  value={block.style || "bullet"}
                  onChange={(e) => updateBlock(index, { style: e.target.value })}
                  className="border p-2 rounded w-full"
                >
                  <option value="bullet">Bullet</option>
                  <option value="number">Number</option>
                </select>
              </div>

              {/* Heading + Description List Items */}
              {block.items?.map((item: any, itemIndex: number) => (
                <div key={itemIndex} className="border p-3 rounded bg-gray-50">

                  {/* Heading (bold) */}
                  <label className="block mb-1 font-medium">Heading (Bold)</label>
                  <input
                    className="border p-2 w-full mb-3"
                    placeholder="Enter heading..."
                    value={item.title}
                    onChange={(e) => {
                      const updatedItems = [...block.items];
                      updatedItems[itemIndex].title = e.target.value;
                      updateBlock(index, { items: updatedItems });
                    }}
                  />

                  {/* Description */}
                  <label className="block mb-1 font-medium">Description</label>
                  <textarea
                    className="border p-2 w-full"
                    placeholder="Enter description..."
                    rows={3}
                    value={item.description}
                    onChange={(e) => {
                      const updatedItems = [...block.items];
                      updatedItems[itemIndex].description = e.target.value;
                      updateBlock(index, { items: updatedItems });
                    }}
                  />

                  {/* Delete Item */}
                  <button
                    className="text-red-600 text-sm underline mt-2"
                    onClick={() => {
                      const updated = block.items.filter(
                        (_: any, idx: number) => idx !== itemIndex
                      );
                      updateBlock(index, { items: updated });
                    }}
                  >
                    Delete Item
                  </button>
                </div>
              ))}

              {/* Add New List Item */}
              <button
                onClick={() =>
                  updateBlock(index, {
                    items: [...(block.items || []), { title: "", description: "" }],
                  })
                }
                className="bg-gray-200 px-3 py-1 rounded"
              >
                + Add List Item
              </button>
            </div>
          )}
          {/* ---------------- END LIST BLOCK ---------------- */}


          {/* Accordion Block */}
          {block.type === "accordion" && (
            <AccordionEditor
              block={block}
              index={index}
              updateBlock={updateBlock}
            />
          )}

          {/* Table Block */}
          {block.type === "table" && (
            <TableEditor
              block={block}
              index={index}
              updateBlock={updateBlock}
            />
          )}

        </div>
      ))}
    </div>
  );
}

/* --------------------- ACCORDION EDITOR --------------------- */

function AccordionEditor({ block, index, updateBlock }: any) {
  const items = block.items || [];

  function updateItem(i: number, field: string, value: string) {
    const updated = [...items];
    updated[i][field] = value;
    updateBlock(index, { items: updated });
  }

  function addItem() {
    updateBlock(index, { items: [...items, { q: "", a: "" }] });
  }

  function removeItem(i: number) {
    updateBlock(index, { items: items.filter((_: any, idx: number) => idx !== i) });
  }

  return (
    <div className="space-y-4">
      {items.map((item: any, i: number) => (
        <div key={i} className="border p-3 rounded bg-gray-50">
          <input
            className="border p-2 w-full mb-2"
            placeholder="Question"
            value={item.q}
            onChange={(e) => updateItem(i, "q", e.target.value)}
          />
          <textarea
            className="border p-2 w-full"
            placeholder="Answer"
            value={item.a}
            onChange={(e) => updateItem(i, "a", e.target.value)}
          />

          <button
            className="text-red-600 text-sm mt-2 underline"
            onClick={() => removeItem(i)}
          >
            Delete Item
          </button>
        </div>
      ))}

      <button onClick={addItem} className="bg-gray-200 px-3 py-1 rounded">
        + Add Accordion Item
      </button>
    </div>
  );
}

/* --------------------- TABLE EDITOR --------------------- */

function TableEditor({ block, index, updateBlock }: any) {
  const headers = block.headers || [];
  const rows = block.rows || [];

  function setHeader(i: number, value: string) {
    const updated = [...headers];
    updated[i] = value;
    updateBlock(index, { headers: updated });
  }

  function setCell(row: number, col: number, value: string) {
    const updated = [...rows];
    updated[row][col] = value;
    updateBlock(index, { rows: updated });
  }

  return (
    <div className="space-y-4">

      {/* Headers */}
      <div>
        <h4 className="font-semibold mb-2">Table Headers</h4>
        {headers.map((h: string, i: number) => (
          <input
            key={i}
            className="border p-2 w-full mb-2"
            value={h}
            onChange={(e) => setHeader(i, e.target.value)}
          />
        ))}
        <button
          onClick={() => updateBlock(index, { headers: [...headers, ""] })}
          className="bg-gray-200 px-3 py-1 rounded"
        >
          + Add Column
        </button>
      </div>

      {/* Rows */}
      <div>
        <h4 className="font-semibold mb-2">Rows</h4>
        {rows.map((row: string[], rowIndex: number) => (
          <div key={rowIndex} className="grid grid-cols-3 gap-3 mb-2">
            {row.map((col: string, colIndex: number) => (
              <input
                key={colIndex}
                className="border p-2"
                value={col}
                onChange={(e) =>
                  setCell(rowIndex, colIndex, e.target.value)
                }
              />
            ))}
          </div>
        ))}

        <button
          onClick={() =>
            updateBlock(index, {
              rows: [...rows, headers.map(() => "")]
            })
          }
          className="bg-gray-200 px-3 py-1 rounded"
        >
          + Add Row
        </button>
      </div>

    </div>
  );
}
