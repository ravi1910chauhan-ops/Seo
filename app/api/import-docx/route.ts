import { NextResponse } from "next/server";
import mammoth from "mammoth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { value: html } = await mammoth.convertToHtml({ buffer });

    return NextResponse.json({ success: true, html });
  } catch (err) {
    console.error("DOCX parse error:", err);
    return NextResponse.json({ success: false, error: "DOCX parsing failed" });
  }
}
