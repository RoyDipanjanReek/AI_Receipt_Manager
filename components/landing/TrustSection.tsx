const trustPoints = ["SOC 2 Ready", "GDPR Compliant", "99.95% Uptime", "API Audit Logs", "Role-based Access"];

export function TrustSection() {
  return (
    <section id="trust" className="mx-auto w-full max-w-[1600px] rounded-3xl border border-slate-200 bg-white px-6 py-8 sm:px-8">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
        Trusted by finance teams shipping fast
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {trustPoints.map((point) => (
          <div
            key={point}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-medium text-slate-900 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-100"
          >
            {point}
          </div>
        ))}
      </div>
    </section>
  );
}
