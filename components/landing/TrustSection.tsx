const logos = ["Google", "Microsoft", "Stripe", "Notion", "Dropbox"];

export function TrustSection() {
  return (
    <section id="features" className="mx-auto w-full max-w-[1400px] px-4 pb-12 pt-2 sm:px-0">
      <p className="text-center text-sm text-slate-500">Trusted by thousands of users</p>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {logos.map((logo) => (
          <div key={logo} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-center text-lg font-semibold text-slate-500">
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}
