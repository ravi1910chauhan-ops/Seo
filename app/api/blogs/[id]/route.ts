import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/* ===========================================================
   GET → Fetch single blog
=========================================================== */
export async function GET(
  request: NextRequest,
  context: any
) {
  const blogId = Number(context.params.id);

  if (Number.isNaN(blogId)) {
    return NextResponse.json(
      { success: false, error: "Invalid blog ID" },
      { status: 400 }
    );
  }

  try {
    const { data: blog, error } = await supabaseAdmin
      .from("blogs")
      .select("*")
      .eq("id", blogId)
      .single();

    if (error || !blog) {
      return NextResponse.json(
        { success: false, error: "Blog not found" },
        { status: 404 }
      );
    }

    let blocks: any[] = [];

    if (typeof blog.blocks === "string") {
      try {
        blocks = JSON.parse(blog.blocks);
      } catch {
        blocks = [];
      }
    } else if (Array.isArray(blog.blocks)) {
      blocks = blog.blocks;
    }

    return NextResponse.json({
      success: true,
      blog: { ...blog, blocks },
    });
  } catch (error) {
    console.error("❌ GET blog error:", error);
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}

/* ===========================================================
   PUT → Update blog
=========================================================== */
export async function PUT(
  request: NextRequest,
  context: any
) {
  const blogId = Number(context.params.id);

  if (Number.isNaN(blogId)) {
    return NextResponse.json(
      { success: false, error: "Invalid blog ID" },
      { status: 400 }
    );
  }

  const body = await request.json();

  try {
    const { error } = await supabaseAdmin
      .from("blogs")
      .update({
        title: body.title,
        slug: body.slug,
        coverImage: body.coverImage ?? null,
        coverImageAlt: body.coverImageAlt ?? null,
        metaTitle: body.metaTitle ?? null,
        metaDescription: body.metaDescription ?? null,
        blocks: JSON.stringify(body.blocks ?? []),
        isPublished: Boolean(body.isPublished),
      })
      .eq("id", blogId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ UPDATE blog error:", error);
    return NextResponse.json(
      { success: false, error: "Update failed" },
      { status: 500 }
    );
  }
}

/* ===========================================================
   DELETE → Remove blog
=========================================================== */
export async function DELETE(
  request: NextRequest,
  context: any
) {
  const blogId = Number(context.params.id);

  if (Number.isNaN(blogId)) {
    return NextResponse.json(
      { success: false, error: "Invalid blog ID" },
      { status: 400 }
    );
  }

  try {
    const { error } = await supabaseAdmin
      .from("blogs")
      .delete()
      .eq("id", blogId);

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ DELETE blog error:", error);
    return NextResponse.json(
      { success: false, error: "Delete failed" },
      { status: 500 }
    );
  }
}
