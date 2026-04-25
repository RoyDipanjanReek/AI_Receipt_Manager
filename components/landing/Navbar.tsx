import Link from "next/link";
import { Receipt, ChevronRight } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";

const navItems = [
  { label: "Product", href: "#product" },
  { label: "Security", href: "#trust" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 px-4 pt-4 sm:px-8 lg:px-12">
      <nav className="flex min-h-16 w-full items-center justify-between rounded-2xl border border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <Receipt className="h-4 w-4" aria-hidden="true" />
          </span>
          AI Receipt Manager
        </Link>

        <div className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} className="transition-colors duration-200 hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/login" className="hidden rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900 sm:block">
            Sign in
          </Link>
          <Link href="/register">
            <CTAButton className="h-10 px-4 text-sm">
              Book demo
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </CTAButton>
          </Link>
        </div>
      </nav>
    </header>
  );
}
