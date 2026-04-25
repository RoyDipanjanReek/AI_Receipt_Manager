import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/auth";
import { DashboardClient } from "@/components/DashboardClient";
import { queryReceiptsWithAnalytics } from "@/repositories/receipt-repository";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const initialData = await queryReceiptsWithAnalytics({
    userId: session.user.id,
    page: 1,
    limit: 9,
    category: "All",
  });

  return <DashboardClient initialData={initialData} userLabel={session.user.name || session.user.email || "User"} />;
}
