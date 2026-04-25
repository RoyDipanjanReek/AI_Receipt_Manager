import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";
import { HeroUploadCard } from "@/components/landing/HeroUploadCard";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200 bg-gradient-to-br from-[#f8fcfa] via-[#f2f7f4] to-[#edf4ef] px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
      <div className="pointer-events-none absolute -left-16 top-10 h-40 w-40 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-emerald-300/35 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1600px] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Badge className="rounded-full border border-emerald-300/70 bg-emerald-50 px-3 py-1 text-emerald-700">
            AI-powered spend intelligence
          </Badge>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Receipt chaos in.
            <br />
            Financial clarity out.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Upload photos or PDFs and let AI extract every line item into clean, auditable records your finance team can trust.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard">
              <CTAButton>Start free trial</CTAButton>
            </Link>
            <Link href="/dashboard">
              <CTAButton variant="ghost">See live dashboard</CTAButton>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <p className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Bank-grade security
            </p>
            <p className="inline-flex items-center gap-2">
              <Zap className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              Sub-3s extraction
            </p>
            <p className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              98%+ data accuracy
            </p>
          </div>
        </div>

        <HeroUploadCard />
      </div>
    </section>
  );
}
