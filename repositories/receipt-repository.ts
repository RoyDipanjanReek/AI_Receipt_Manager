import Receipt from "@/models/Receipt";
import { connectDb } from "@/lib/db";
import { sanitizeOptionalText } from "@/lib/sanitize";

export type ReceiptQueryInput = {
  userId: string;
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
  needsReview?: boolean;
  dateFrom?: string;
  dateTo?: string;
};

function buildReceiptFilter(input: {
  userId: string;
  search?: string | null;
  category?: string | null;
  needsReview?: boolean;
  dateFrom?: string;
  dateTo?: string;
}) {
  const safeSearch = sanitizeOptionalText(input.search);
  const safeCategory = sanitizeOptionalText(input.category);

  const filter: Record<string, unknown> = { userId: input.userId };
  if (safeCategory && safeCategory !== "All") {
    filter.category = safeCategory;
  }
  if (typeof input.needsReview === "boolean") {
    filter.needsReview = input.needsReview;
  }
  if (input.dateFrom || input.dateTo) {
    filter.date = {};
    if (input.dateFrom) {
      (filter.date as Record<string, unknown>).$gte = new Date(input.dateFrom);
    }
    if (input.dateTo) {
      (filter.date as Record<string, unknown>).$lte = new Date(input.dateTo);
    }
  }
  if (safeSearch) {
    filter.$or = [
      { storeName: { $regex: safeSearch, $options: "i" } },
      { "items.name": { $regex: safeSearch, $options: "i" } },
    ];
  }
  return filter;
}

function mapReceiptRow(row: Record<string, unknown>) {
  return {
    _id: String(row._id),
    userId: String(row.userId),
    storeName: String(row.storeName),
    date: new Date(String(row.date)).toISOString(),
    items: Array.isArray(row.items)
      ? row.items.map((item) => ({
          name: String((item as Record<string, unknown>).name),
          price: Number((item as Record<string, unknown>).price),
        }))
      : [],
    total: Number(row.total),
    tax: row.tax === null ? null : Number(row.tax),
    imageUrl: String(row.imageUrl),
    category: row.category ? String(row.category) : "General",
    extractionConfidence: Number(row.extractionConfidence ?? 0.7),
    needsReview: Boolean(row.needsReview),
    createdAt: new Date(String(row.createdAt)).toISOString(),
    updatedAt: new Date(String(row.updatedAt)).toISOString(),
  };
}

export async function queryReceiptsWithAnalytics(input: ReceiptQueryInput) {
  const page = Math.max(1, input.page || 1);
  const limit = Math.min(100, Math.max(1, input.limit || 9));
  const filter = buildReceiptFilter({
    userId: input.userId,
    search: input.search,
    category: input.category,
    needsReview: input.needsReview,
    dateFrom: input.dateFrom,
    dateTo: input.dateTo,
  });

  await connectDb();
  const skip = (page - 1) * limit;
  const [totalCount, rows, categoryAgg, monthlyAgg] = await Promise.all([
    Receipt.countDocuments(filter),
    Receipt.find(filter).sort({ date: -1 }).skip(skip).limit(limit).lean(),
    Receipt.aggregate([{ $match: filter }, { $group: { _id: "$category", value: { $sum: "$total" } } }, { $sort: { value: -1 } }]),
    Receipt.aggregate([
      { $match: filter },
      { $group: { _id: { year: { $year: "$date" }, month: { $month: "$date" } }, value: { $sum: "$total" } } },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
  ]);

  const receipts = rows.map((row) => mapReceiptRow(row as unknown as Record<string, unknown>));

  return {
    receipts,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages: Math.max(1, Math.ceil(totalCount / limit)),
    },
    analytics: {
      totalSpending: Number(rows.reduce((sum, row) => sum + Number((row as { total: number }).total), 0).toFixed(2)),
      totalTax: Number(rows.reduce((sum, row) => sum + Number((row as { tax?: number | null }).tax || 0), 0).toFixed(2)),
      categoryData: categoryAgg.map((row) => ({ label: String(row._id || "General"), value: Number(row.value) })),
      monthlyData: monthlyAgg.map((row) => ({
        label: `${row._id.year}-${String(row._id.month).padStart(2, "0")}`,
        value: Number(row.value),
      })),
    },
  };
}

export async function createReceiptForUser(
  userId: string,
  payload: {
    storeName: string;
    date: string;
    items: Array<{ name: string; price: number }>;
    total: number;
    tax: number | null;
    imageUrl: string;
    category?: string;
    extractionConfidence: number;
    needsReview: boolean;
  },
) {
  await connectDb();
  return Receipt.create({
    userId,
    ...payload,
    date: new Date(payload.date),
    category: payload.category || "General",
  });
}

export async function bulkDeleteReceiptsForUser(userId: string, ids: string[]) {
  await connectDb();
  const result = await Receipt.deleteMany({
    userId,
    _id: { $in: ids },
  });
  return result.deletedCount || 0;
}

export async function listReceiptsForExport(input: { userId: string; search?: string | null; category?: string | null }) {
  const filter = buildReceiptFilter({
    userId: input.userId,
    search: input.search,
    category: input.category,
  });

  await connectDb();
  return Receipt.find(filter).sort({ date: -1 }).lean();
}

export async function listReceiptsForUser(userId: string) {
  await connectDb();
  const rows = await Receipt.find({ userId }).sort({ date: -1 }).lean();
  return rows.map((row) => mapReceiptRow(row as unknown as Record<string, unknown>));
}
