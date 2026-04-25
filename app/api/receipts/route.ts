import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthSession } from "@/lib/auth";
import { sanitizeReceiptInput, saveReceiptSchema } from "@/lib/parser";
import { createReceiptForUser, queryReceiptsWithAnalytics } from "@/repositories/receipt-repository";

const querySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(9),
  needsReview: z.coerce.boolean().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

export async function GET(request: Request) {
  try {
    const session = await requireAuthSession();
    const url = new URL(request.url);
    const query = querySchema.parse({
      search: url.searchParams.get("search") || undefined,
      category: url.searchParams.get("category") || undefined,
      page: url.searchParams.get("page") || "1",
      limit: url.searchParams.get("limit") || "9",
      needsReview: url.searchParams.get("needsReview") || undefined,
      dateFrom: url.searchParams.get("dateFrom") || undefined,
      dateTo: url.searchParams.get("dateTo") || undefined,
    });

    const result = await queryReceiptsWithAnalytics({
      userId: session.user.id,
      search: query.search,
      category: query.category,
      page: query.page,
      limit: query.limit,
      needsReview: query.needsReview,
      dateFrom: query.dateFrom,
      dateTo: query.dateTo,
    });
    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch receipts.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAuthSession();
    const body = await request.json();
    const parsed = saveReceiptSchema.parse(body);
    const sanitized = sanitizeReceiptInput(parsed);

    const created = await createReceiptForUser(session.user.id, sanitized);

    return NextResponse.json({ receipt: created }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to save receipt.";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
