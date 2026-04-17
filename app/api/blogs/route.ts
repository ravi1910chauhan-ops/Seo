// app/api/blogs/route.ts
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";
import slugify from "slugify";

/* =======================================================
   GET → return all blogs (newest first)
======================================================= */
export async function GET() {
  try {
    const { data: blogs, error } = await supabaseAdmin
      .from("blogs")
      .select(
        `
        id,
        title,
        slug,
        coverImage,
        coverImageAlt,
        metaTitle,
        metaDescription,
        blocks,
        isPublished,
        createdAt
        `
      )
      .order("createdAt", { ascending: false });

    if (error) {
      throw error;
    }

    const parsedBlogs = (blogs ?? []).map((blog: any) => {
      if (blog.blocks && typeof blog.blocks === "string") {
        try {
          blog.blocks = JSON.parse(blog.blocks);
        } catch {
          blog.blocks = [];
        }
      }

      if (!Array.isArray(blog.blocks)) {
        blog.blocks = [];
      }

      return blog;
    });

    return NextResponse.json({ success: true, blogs: parsedBlogs });
  } catch (err: any) {
    console.error("❌ SUPABASE GET BLOGS ERROR →", err);
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}

/* =======================================================
   POST → Create a blog
======================================================= */
export async function POST(req: Request) {
  try {
    const body = await req.json();

    let slug =
      body.slug?.trim() ||
      slugify(body.title || "untitled", { lower: true, strict: true });

    // ✅ Ensure slug uniqueness
    const { data: existing } = await supabaseAdmin
      .from("blogs")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }

    const blocksJson = JSON.stringify(body.blocks ?? []);

    const { data: insertedBlog, error } = await supabaseAdmin
      .from("blogs")
      .insert({
        title: body.title,
        slug,
        coverImage: body.coverImage ?? null,
        coverImageAlt: body.coverImageAlt ?? null,
        metaTitle: body.metaTitle ?? null,
        metaDescription: body.metaDescription ?? null,
        blocks: blocksJson,
        isPublished: Boolean(body.isPublished ?? true),
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      blog: {
        id: insertedBlog.id,
        slug,
        title: body.title,
        coverImage: body.coverImage ?? null,
        coverImageAlt: body.coverImageAlt ?? null,
        metaTitle: body.metaTitle ?? null,
        metaDescription: body.metaDescription ?? null,
        blocks: body.blocks ?? [],
        isPublished: Boolean(body.isPublished ?? true),
      },
    });
  } catch (err: any) {
    console.error("❌ SUPABASE BLOG CREATE ERROR →", err);
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}

/* =======================================================
   DELETE → Delete a blog
======================================================= */
export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Blog ID is required" },
        { status: 400 }
      );
    }

    const blogId = Number(id);
    if (isNaN(blogId)) {
      return NextResponse.json(
        { success: false, error: "Invalid Blog ID" },
        { status: 400 }
      );
    }

    // Optional existence check (keeps behavior same as MySQL)
    const { data: exists } = await supabaseAdmin
      .from("blogs")
      .select("id")
      .eq("id", blogId)
      .maybeSingle();

    if (!exists) {
      return NextResponse.json(
        { success: false, error: "Blog not found" },
        { status: 404 }
      );
    }

    const { error } = await supabaseAdmin
      .from("blogs")
      .delete()
      .eq("id", blogId);

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: "Blog deleted successfully",
      deletedId: blogId,
    });
  } catch (err: any) {
    console.error("❌ SUPABASE BLOG DELETE ERROR →", err);
    return NextResponse.json(
      { success: false, error: String(err) },
      { status: 500 }
    );
  }
}
