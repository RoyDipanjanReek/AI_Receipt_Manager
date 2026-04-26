import Link from "next/link";
import { UploadCloud } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";

export function UploadSection() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-[1400px] px-4 sm:px-0">
      {/* Large upload surface acts as the core value demonstration section. */}
      <div className="group rounded-3xl border-2 border-dashed border-indigo-300 bg-white p-8 transition-all duration-200 hover:border-indigo-400 hover:shadow-md sm:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_320px]">
          <div className="text-center lg:text-left">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm">
              <UploadCloud className="h-7 w-7" aria-hidden="true" />
            </span>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">Drag & drop your receipt here</p>
            <p className="mt-1 text-lg text-slate-600">or click to browse</p>
            <p className="mt-3 text-sm text-slate-500">Supports JPG, PNG, PDF</p>
            <div className="mt-6">
              <Link href="/dashboard">
                <CTAButton className="h-11 px-6">Upload Receipt</CTAButton>
              </Link>
            </div>
          </div>

          {/* Small visual receipt mock keeps this section engaging without heavy assets. */}
          <div className="mx-auto w-full max-w-[260px] rounded-3xl bg-gradient-to-br from-indigo-50 to-emerald-50 p-5">
            <div className="rotate-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-semibold tracking-wide text-slate-700">SUPER MART</p>
              <div className="mt-3 space-y-1 text-[11px] text-slate-500">
                <p>Milk ........ $3.2</p>
                <p>Eggs ........ $2.1</p>
                <p>Bread ...... $2.5</p>
              </div>
              <p className="mt-3 border-t border-slate-200 pt-2 text-xs font-semibold text-slate-800">Total: $7.80</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
