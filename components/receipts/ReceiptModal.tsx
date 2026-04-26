import { X } from "lucide-react";
import type { ReceiptDocument } from "@/types/receipt";
import { Button } from "@/components/ui/button";
import { ItemsTable } from "@/components/receipts/ItemsTable";

type ReceiptModalProps = {
  receipt: ReceiptDocument | null;
  onClose: () => void;
};

export function ReceiptModal({ receipt, onClose }: ReceiptModalProps) {
  if (!receipt) return null;

  const formattedDate = new Date(receipt.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const subtotal = receipt.items.reduce((sum, item) => sum + item.price, 0);
  const tax = receipt.tax ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-sm animate-modal-fade" onClick={onClose}>
      {/* Modal card: centered, rounded, and scroll-safe for long receipts. */}
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl animate-modal-scale"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">{receipt.storeName}</h3>
            <p className="mt-1 text-sm text-slate-500">{formattedDate}</p>
          </div>
          <button
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition-all duration-200 hover:bg-slate-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <ItemsTable items={receipt.items} />
        </div>

        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <div className="flex items-center justify-between">
            <p>Subtotal</p>
            <p>₹{subtotal.toFixed(2)}</p>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <p>Tax</p>
            <p>₹{tax.toFixed(2)}</p>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
            <p>Total</p>
            <p>₹{receipt.total.toFixed(2)}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Button variant="outline" className="border-slate-300 bg-white text-slate-700 hover:bg-slate-100" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}