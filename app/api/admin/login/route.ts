import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    console.log("🔐 LOGIN ATTEMPT");
    console.log("EMAIL RECEIVED:", email);

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Check email
    if (email !== "admin@digital.com") {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Check password
    const valid = await bcrypt.compare(password, process.env.ADMIN_HASH!);

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Create JWT token with 15 minutes expiry
    const secret = new TextEncoder().encode(process.env.ADMIN_JWT_SECRET!);
    const token = await new SignJWT({ role: "admin", email })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("15m") // 15 minutes
      .sign(secret);

    console.log("✅ Token created (expires in 15 minutes)");

    const response = NextResponse.json({ success: true });

    response.cookies.set({
      name: "admin_token",
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 15, // 15 minutes in seconds
    });

    return response;

  } catch (err) {
    console.error("❌ ADMIN LOGIN ERROR:", err);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}