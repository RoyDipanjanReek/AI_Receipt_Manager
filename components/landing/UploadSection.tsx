import Link from "next/link";
import { FileText, LoaderCircle, Sparkle, UploadCloud } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";

export function UploadSection() {
  return (
    <section id="product" className="mx-auto w-full max-w-[1600px] rounded-[28px] border border-slate-200 bg-white px-6 py-10 sm:px-8 sm:py-12">
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="text-sm font-medium text-emerald-700">Upload receipts in seconds</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Drop files once.
            <br />
            Let AI do the manual work.
          </h2>
          <p className="mt-4 max-w-xl text-base text-slate-600">
            Drag and drop bulk receipts, parse totals instantly, and keep every invoice attached to the right transaction.
          </p>

          {/* Dashed zone creates a direct interaction cue with a clear call-to-action */}
          <div className="group mt-8 rounded-3xl border-2 border-dashed border-emerald-300 bg-emerald-50/40 p-8 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-50/60">
            <div className="mx-auto flex max-w-md flex-col items-center text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-700 shadow-sm">
                <UploadCloud className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="mt-4 text-lg font-semibold text-slate-900">Drag & drop your receipts here</p>
              <p className="mt-2 text-sm text-slate-600">Supports JPG, PNG, PDF up to 20MB per file</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/dashboard">
                  <CTAButton>Choose files</CTAButton>
                </Link>
                <button className="inline-flex h-11 items-center rounded-2xl border border-slate-300 bg-white px-5 text-sm font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100">
                  Paste screenshot
                </button>
              </div>
              <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                <LoaderCircle className="h-3.5 w-3.5 animate-spin text-emerald-700" aria-hidden="true" />
                Auto-categorizing sample receipt...
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-900">Live parsing preview</p>
          <div className="mt-4 space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
            <p className="inline-flex items-center gap-2 text-sm text-slate-600">
              <FileText className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              receipt_2026_04_24.pdf
            </p>
            <div className="h-2 rounded-full bg-slate-200">
              <div className="h-2 w-4/5 rounded-full bg-emerald-600" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-900">Merchant: Northwind Foods</p>
              <p className="text-sm text-slate-600">Category: Meals & Entertainment</p>
              <p className="text-sm text-slate-600">Total: $148.75</p>
            </div>
          </div>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-slate-500">
            <Sparkle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            Review suggestions appear before final save.
          </p>
        </div>
      </div>
    </section>
  );
}
