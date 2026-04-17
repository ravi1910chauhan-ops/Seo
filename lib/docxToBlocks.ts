function stripP(html: string) {
  if (!html) return "";

  // If content is a UL or OL, keep as-is
  if (html.trim().startsWith("<ul") || html.trim().startsWith("<ol")) {
    return html.trim();
  }

  // Strip <p> wrapper only
  return html
    .replace(/^<p>/i, "")
    .replace(/<\/p>$/i, "")
    .trim();
}



export function convertDocHtmlToBlocks(html: string) {
  const blocks: any[] = [];
  if (!html) return blocks;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");

  function walk(node: HTMLElement) {
    for (const el of Array.from(node.children)) {
      const tag = el.tagName.toLowerCase();

      // HEADINGS
      if (tag.match(/^h[1-6]$/)) {
        blocks.push({
          type: "heading",
          level: Number(tag[1]),
          text: el.textContent?.trim() || "",
        });
        continue; // IMPORTANT
      }

      // TABLE
if (tag === "table") {
  const allRows: string[][] = [];

  const trList = Array.from(
    el.querySelectorAll(":scope > tr, :scope > thead > tr, :scope > tbody > tr")
  );

  trList.forEach(tr => {
    const cells = Array.from(tr.children)
      .filter(c => ["TH", "TD"].includes(c.tagName))
      .map(c => stripP(c.innerHTML.trim()));

    if (cells.length > 0) allRows.push(cells);
  });

  if (allRows.length === 0) {
    blocks.push({
      type: "table",
      headers: ["Column 1"],
      rows: [[""]],
    });
    continue;
  }

  // -------------- FIX: Use first row as header --------------
  const headers = allRows[0];

  // Remaining rows are body rows
  const dataRows = allRows.slice(1);

  // Normalize body row lengths
  const normalizedRows = dataRows.map(r => {
    const diff = headers.length - r.length;
    return diff > 0 ? [...r, ...Array(diff).fill("")] : r.slice(0, headers.length);
  });

  blocks.push({
    type: "table",
    headers,
    rows: normalizedRows.length > 0 ? normalizedRows : [headers.map(() => "")],
  });

  continue;
}





      // PARAGRAPH
      if (tag === "p") {
        const cleanHtml = el.innerHTML.trim();
        if (cleanHtml !== "") {
          blocks.push({
            type: "paragraph",
            html: `<p>${cleanHtml}</p>`,
          });
        }
        continue; // IMPORTANT
      }

      // UL
      if (tag === "ul") {
        const items = Array.from(el.querySelectorAll(":scope > li")).map((li) => ({
          descriptionHtml: `<p>${li.innerHTML.trim()}</p>`,
        }));

        blocks.push({
          type: "list",
          style: "bullet",
          items,
        });

        continue; // IMPORTANT
      }

      // OL
      if (tag === "ol") {
        const items = Array.from(el.querySelectorAll(":scope > li")).map((li) => ({
          descriptionHtml: `<p>${li.innerHTML.trim()}</p>`,
        }));

        blocks.push({
          type: "list",
          style: "number",
          items,
        });

        continue; // IMPORTANT
      }

      // DEFAULT - Recurse into children only if NOT a block type
      walk(el as HTMLElement);
    }
  }

  walk(doc.body);

  return blocks;
}
