import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";
import { DashboardPreview } from "@/components/landing/DashboardPreview";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
      {/* Soft background glow keeps hero premium without visual noise. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50" />
      <div className="pointer-events-none absolute left-20 top-16 h-40 w-40 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-24 h-52 w-52 rounded-full bg-emerald-200/35 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Badge className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-600">
            AI-powered receipt management
          </Badge>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Turn Receipts into
            <br /> Insights in Seconds
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Turn messy receipts into clean financial insights instantly with AI extraction, smart categorization, and real-time expense tracking.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard">
              <CTAButton>Get Started Free</CTAButton>
            </Link>
            <Link href="/dashboard">
              <CTAButton variant="ghost">See how it works</CTAButton>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <p className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              AI-powered
            </p>
            <p className="inline-flex items-center gap-2">
              <Zap className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              Fast
            </p>
            <p className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-indigo-600" aria-hidden="true" />
              Secure
            </p>
          </div>
        </div>

        <DashboardPreview />
      </div>
    </section>
  );
}
