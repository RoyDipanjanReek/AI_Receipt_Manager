import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { extractReceiptDataFromImage, extractReceiptDataFromPdf } from "@/lib/ai";
import { requireAuthSession } from "@/lib/auth";
import { normalizeForForm } from "@/lib/parser";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const session = await requireAuthSession();
    const ip = getClientIp(request);
    const rate = rateLimit(`extract:${session.user.id}:${ip}`, 15, 60_000);
    if (!rate.allowed) {
      return NextResponse.json({ error: "Rate limit exceeded for extraction." }, { status: 429 });
    }

    const body = (await request.json()) as { imageUrl?: string; mimeType?: string };
    const imageUrl = body.imageUrl;
    const mimeType = body.mimeType;

    if (!imageUrl || !mimeType) {
      return NextResponse.json({ error: "imageUrl and mimeType are required." }, { status: 400 });
    }
    if (!imageUrl.startsWith("/uploads/")) {
      return NextResponse.json({ error: "Invalid imageUrl. Use uploaded files only." }, { status: 400 });
    }

    const localPath = path.join(process.cwd(), "public", imageUrl.replace(/^\//, ""));
    const fileBuffer = await fs.readFile(localPath);
    let extracted;
    if (mimeType === "application/pdf") {
      extracted = await extractReceiptDataFromPdf(fileBuffer);
    } else {
      const base64 = fileBuffer.toString("base64");
      const imageDataUrl = `data:${mimeType};base64,${base64}`;
      extracted = await extractReceiptDataFromImage(imageDataUrl);
    }
    const normalized = normalizeForForm(extracted, imageUrl);

    return NextResponse.json({ extracted, normalized });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Extraction failed.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
