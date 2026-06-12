import { NextRequest, NextResponse } from "next/server";
import { db } from "../../lib/db";
import { nanoid } from "nanoid";
import { jwtVerify } from "jose";

export async function POST(req: NextRequest) {
  try {
    // Basic Auth Check
    const token = req.cookies.get("admin_token")?.value;
    if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    
    const secret = new TextEncoder().encode(process.env.JWT_SECRET || "default_secret");
    await jwtVerify(token, secret);

    const { employeeName, role, certificateType, issueDate } = await req.json();

    // Generate unique ID (e.g. V1A-9XKL format)
    const id = nanoid(8).toUpperCase().replace(/(.{3})(.{4})/, "$1-$2");

    const certificate = await db.certificate.create({
      data: {
        id,
        employeeName,
        role,
        certificateType,
        issueDate: new Date(issueDate),
      },
    });

    return NextResponse.json({ success: true, certificate });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create certificate" }, { status: 500 });
  }
}
