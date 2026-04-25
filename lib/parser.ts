import { z } from "zod";
import type { ExtractedReceipt, ReceiptInput } from "@/types/receipt";
import { sanitizeOptionalText, sanitizeText } from "@/lib/sanitize";

export const extractedReceiptSchema = z.object({
  store_name: z.string().nullable(),
  date: z.string().nullable(),
  items: z
    .array(
      z.object({
        name: z.string().nullable(),
        price: z.number().nullable(),
      }),
    )
    .nullable(),
  total: z.number().nullable(),
  tax: z.number().nullable(),
});

export const saveReceiptSchema = z.object({
  storeName: z.string().min(1),
  date: z.string().min(1),
  items: z.array(
    z.object({
      name: z.string().min(1),
      price: z.number().nonnegative(),
    }),
  ),
  total: z.number().nonnegative(),
  tax: z.number().nullable(),
  imageUrl: z.string().min(1),
  category: z.string().optional(),
  extractionConfidence: z.number().min(0).max(1),
  needsReview: z.boolean(),
});

export function parseExtractedReceipt(data: unknown): ExtractedReceipt {
  return extractedReceiptSchema.parse(data);
}

// Clean and normalize AI response into a stable shape for the edit form.
export function normalizeForForm(extracted: ExtractedReceipt, imageUrl: string): ReceiptInput {
  const items =
    extracted.items
      ?.filter((item) => item.name && item.price !== null)
      .map((item) => ({
        name: sanitizeText(item.name as string),
        price: Number(item.price as number),
      })) || [];

  const totalFromItems = items.reduce((sum, item) => sum + item.price, 0);
  const confidence = calculateExtractionConfidence(extracted);

  return {
    storeName: sanitizeOptionalText(extracted.store_name) || "Unknown Store",
    date: extracted.date || new Date().toISOString().slice(0, 10),
    items,
    total: extracted.total ?? Number(totalFromItems.toFixed(2)),
    tax: extracted.tax ?? null,
    imageUrl,
    category: guessCategory(extracted.store_name, items),
    extractionConfidence: confidence,
    needsReview: confidence < 0.75,
  };
}

export function sanitizeReceiptInput(payload: z.infer<typeof saveReceiptSchema>) {
  return {
    ...payload,
    storeName: sanitizeText(payload.storeName),
    category: sanitizeOptionalText(payload.category) || "General",
    items: payload.items.map((item) => ({
      name: sanitizeText(item.name),
      price: item.price,
    })),
  };
}

// Beginner-friendly simple categorization logic.
export function guessCategory(storeName: string | null, items: Array<{ name: string; price: number }>) {
  const sourceText = `${storeName ?? ""} ${items.map((item) => item.name).join(" ")}`.toLowerCase();

  if (sourceText.includes("uber") || sourceText.includes("taxi") || sourceText.includes("fuel")) {
    return "Transport";
  }
  if (sourceText.includes("restaurant") || sourceText.includes("cafe") || sourceText.includes("food")) {
    return "Food";
  }
  if (sourceText.includes("medical") || sourceText.includes("pharmacy")) {
    return "Health";
  }
  if (sourceText.includes("mart") || sourceText.includes("grocery")) {
    return "Groceries";
  }
  return "General";
}

function calculateExtractionConfidence(extracted: ExtractedReceipt) {
  let score = 0;
  if (extracted.store_name) score += 0.2;
  if (extracted.date) score += 0.2;
  if (extracted.total !== null) score += 0.2;
  if (extracted.tax !== null) score += 0.1;
  const validItems = extracted.items?.filter((item) => item.name && item.price !== null).length || 0;
  score += Math.min(validItems * 0.1, 0.3);
  return Number(Math.min(score, 1).toFixed(2));
}
