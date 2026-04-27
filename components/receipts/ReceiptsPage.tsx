"use client";

import { useMemo, useState } from "react";
import type { ReceiptDocument } from "@/types/receipt";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ReceiptCard } from "@/components/receipts/ReceiptCard";
import { ReceiptModal } from "@/components/receipts/ReceiptModal";
import { Navbar } from "../dashboard/Navbar";

type ReceiptsPageProps = {
  receipts: ReceiptDocument[];
};

export function ReceiptsPage({ receipts }: ReceiptsPageProps) {
  const [search, setSearch] = useState("");
  const [selectedReceipt, setSelectedReceipt] = useState<ReceiptDocument | null>(null);

  const filteredReceipts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return receipts;
    return receipts.filter((receipt) => receipt.storeName.toLowerCase().includes(query));
  }, [receipts, search]);

  return (
    <div className="min-h-screen bg-[#f4f8f5]">
      {/* Reuse the same app shell to keep navigation consistent. */}
      <Sidebar />
      <div className="lg:pl-64 w-full">
        <Navbar
              searchValue=""
              onSearchChange={() => {}}
              onSearchSubmit={() => {}}
              onOpenUpload={() => {}}
              userLabel=""
            />
        {/* Full-width content area keeps the receipts workspace spacious on large screens. */}
        <main className="w-full space-y-6 px-6 py-6 lg:px-10">
          <section>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Receipts</h1>
            <p className="mt-1 text-sm text-slate-600">View and manage all your uploaded receipts.</p>
          </section>

          <section>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by store name..."
              className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm text-slate-900 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
          </section>

          {filteredReceipts.length === 0 ? (
            <section className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-medium text-slate-800">No receipts found</p>
              <p className="mt-1 text-sm text-slate-500">Try another search term or upload new receipts from Dashboard.</p>
            </section>
          ) : (
            //"grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            <section className="">
              {filteredReceipts.map((receipt) => (
                <ReceiptCard key={receipt._id} receipt={receipt} onClick={() => setSelectedReceipt(receipt)} />
              ))}
            </section>
          )}
        </main>
      </div>

      <ReceiptModal receipt={selectedReceipt} onClose={() => setSelectedReceipt(null)} />
    </div>
  );
}
