import Link from "next/link";
import { Receipt, ChevronRight } from "lucide-react";
import { CTAButton } from "@/components/landing/CTAButton";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-8 lg:px-12">
      {/* Top bar keeps conversion actions always visible while user scrolls. */}
      <nav className="mx-auto flex min-h-16 w-full max-w-[1400px] items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 sm:text-base">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <Receipt className="h-4 w-4" aria-hidden="true" />
          </span>
          ReceiptAI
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
            Login
          </Link>
          <Link href="/dashboard">
            <CTAButton className="h-10 px-4 text-sm">
              Get Started
              <ChevronRight className="ml-1 h-4 w-4" aria-hidden="true" />
            </CTAButton>
          </Link>
        </div>
      </nav>
    </header>
  );
}
