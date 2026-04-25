import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { requireAuthSession } from "@/lib/auth";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

const allowedMimeTypes = ["image/png", "image/jpeg", "image/webp", "application/pdf"];

export async function POST(request: Request) {
  try {
    const session = await requireAuthSession();
    const ip = getClientIp(request);
    const rate = rateLimit(`upload:${session.user.id}:${ip}`, 20, 60_000);
    if (!rate.allowed) {
      return NextResponse.json({ error: "Rate limit exceeded for uploads." }, { status: 429 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
    }

    if (!allowedMimeTypes.includes(file.type)) {
      return NextResponse.json({ error: "Unsupported file type." }, { status: 400 });
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "File size exceeds 5MB limit." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const fileBuffer = Buffer.from(arrayBuffer);

    const uploadDirectory = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDirectory, { recursive: true });

    const extension = file.name.split(".").pop() || "bin";
    const fileName = `${Date.now()}-${Math.round(Math.random() * 1_000_000)}.${extension}`;
    const outputPath = path.join(uploadDirectory, fileName);
    await fs.writeFile(outputPath, fileBuffer);

    return NextResponse.json({
      url: `/uploads/${fileName}`,
      mimeType: file.type,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
