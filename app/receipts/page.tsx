import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { listReceiptsForUser } from "@/repositories/receipt-repository";
import { ReceiptsPage } from "@/components/receipts/ReceiptsPage";

export const dynamic = "force-dynamic";

export default async function ReceiptsRoutePage() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const receipts = await listReceiptsForUser(session.user.id);
  return <ReceiptsPage receipts={receipts} />;
}
