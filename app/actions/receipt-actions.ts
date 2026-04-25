"use server";

import { saveReceiptSchema, sanitizeReceiptInput } from "@/lib/parser";
import { requireAuthSession } from "@/lib/auth";
import { createReceiptForUser } from "@/repositories/receipt-repository";

export async function saveReceiptAction(payload: unknown) {
  try {
    const session = await requireAuthSession();
    const parsed = saveReceiptSchema.parse(payload);
    const sanitized = sanitizeReceiptInput(parsed);

    await createReceiptForUser(session.user.id, sanitized);

    return { success: true, message: "Receipt saved successfully." };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save receipt.";
    return { success: false, message };
  }
}
