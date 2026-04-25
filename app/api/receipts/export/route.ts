import { NextResponse } from "next/server";
import { requireAuthSession } from "@/lib/auth";
import { sanitizeOptionalText } from "@/lib/sanitize";
import { listReceiptsForExport } from "@/repositories/receipt-repository";

export async function GET(request: Request) {
  try {
    const session = await requireAuthSession();
    const url = new URL(request.url);
    const search = sanitizeOptionalText(url.searchParams.get("search"));
    const category = sanitizeOptionalText(url.searchParams.get("category"));

    const receipts = await listReceiptsForExport({
      userId: session.user.id,
      search,
      category,
    });

    const headers = [
      "storeName",
      "date",
      "category",
      "total",
      "tax",
      "needsReview",
      "extractionConfidence",
      "items",
      "imageUrl",
    ];
    const csvRows = [
      headers.join(","),
      ...receipts.map((receipt) => {
        const itemText = Array.isArray(receipt.items)
          ? receipt.items.map((item) => `${item.name}:${Number(item.price).toFixed(2)}`).join(" | ")
          : "";
        const values = [
          receipt.storeName,
          new Date(String(receipt.date)).toISOString().slice(0, 10),
          receipt.category || "General",
          Number(receipt.total).toFixed(2),
          Number(receipt.tax || 0).toFixed(2),
          receipt.needsReview ? "yes" : "no",
          Number(receipt.extractionConfidence || 0.7).toFixed(2),
          itemText,
          receipt.imageUrl,
        ];
        return values.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",");
      }),
    ];

    const csv = csvRows.join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="receipts-export.csv"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "CSV export failed.";
    const status = message === "Unauthorized" ? 401 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
