import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sanitizeText } from "@/lib/sanitize";
import { createUserRecord, findUserByEmail } from "@/repositories/user-repository";

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  password: z.string().min(8).max(120),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.parse(body);

    const safeName = sanitizeText(parsed.name);
    const safeEmail = sanitizeText(parsed.email).toLowerCase();
    if (!safeName || !safeEmail) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    const existingUser = await findUserByEmail(safeEmail);
    if (existingUser) {
      return NextResponse.json({ error: "Email is already registered." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(parsed.password, 12);

    await createUserRecord({
      name: safeName,
      email: safeEmail,
      passwordHash,
    });

    return NextResponse.json({ success: true, message: "Account created successfully." }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to register user.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
