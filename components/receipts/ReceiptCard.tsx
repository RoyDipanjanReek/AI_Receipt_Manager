import type { ReceiptDocument } from "@/types/receipt";

type ReceiptCardProps = {
  receipt: ReceiptDocument;
  onClick: () => void;
};

export function ReceiptCard({ receipt, onClick }: ReceiptCardProps) {
  const formattedDate = new Date(receipt.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <p className="truncate text-lg font-semibold text-slate-900">{receipt.storeName}</p>
      <p className="mt-1 text-sm text-slate-500">{formattedDate}</p>
      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">₹{receipt.total.toFixed(2)}</p>
    </button>
  );
}
