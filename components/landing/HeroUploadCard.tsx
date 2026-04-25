import Link from "next/link";
import { FileText, LoaderCircle, Sparkle, UploadCloud } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";

export function HeroUploadCard() {
  return (
    <div className="mx-auto w-full max-w-[560px] rounded-[28px] border border-slate-200 bg-white/95 p-5 shadow-[0_20px_80px_-45px_rgba(17,24,39,0.55)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1">
      <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/45 p-5 text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
          <UploadCloud className="h-5 w-5" aria-hidden="true" />
        </span>
        <p className="mt-3 text-base font-semibold text-slate-900">Drag & drop receipts</p>
        <p className="mt-1 text-sm text-slate-600">JPG, PNG, PDF up to 20MB</p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Link href="/dashboard">
            <CTAButton className="h-10 px-4 text-sm">Choose files</CTAButton>
          </Link>
          <button className="inline-flex h-10 items-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100">
            Paste
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4">
        <p className="text-sm font-semibold text-slate-900">Live parsing preview</p>
        <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <p className="inline-flex items-center gap-2 text-sm text-slate-600">
            <FileText className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            receipt_2026_04_24.pdf
          </p>
          <div className="h-2 rounded-full bg-slate-200">
            <div className="h-2 w-4/5 rounded-full bg-emerald-600" />
          </div>
          <div className="space-y-1.5 text-sm">
            <p className="font-medium text-slate-900">Merchant: Northwind Foods</p>
            <p className="text-slate-600">Category: Meals & Entertainment</p>
            <p className="text-slate-600">Total: $148.75</p>
          </div>
        </div>
        <p className="mt-3 inline-flex items-center gap-2 text-xs text-slate-500">
          <LoaderCircle className="h-3.5 w-3.5 animate-spin text-emerald-700" aria-hidden="true" />
          Auto-categorizing sample receipt...
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500">
          <Sparkle className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
          Review suggestions appear before final save.
        </p>
      </div>
    </div>
  );
}
