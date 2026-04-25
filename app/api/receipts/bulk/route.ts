import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthSession } from "@/lib/auth";
import { bulkDeleteReceiptsForUser } from "@/repositories/receipt-repository";

const bulkDeleteSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(200),
});

export async function DELETE(request: Request) {
  try {
    const session = await requireAuthSession();
    const body = await request.json();
    const parsed = bulkDeleteSchema.parse(body);

    const deletedCount = await bulkDeleteReceiptsForUser(session.user.id, parsed.ids);

    return NextResponse.json({
      success: true,
      deletedCount,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Bulk delete failed.";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
