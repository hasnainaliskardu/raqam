const methods = [
  { name: "UPI", region: "India", detail: "Instant bank payments" },
  { name: "Paytm", region: "India", detail: "Wallet & payments" },
  { name: "Easypaisa", region: "Pakistan", detail: "Mobile wallet" },
  { name: "JazzCash", region: "Pakistan", detail: "Mobile wallet" },
  { name: "Bank transfer", region: "Local", detail: "Direct to your account" },
  { name: "Cards", region: "Global", detail: "For customers worldwide" },
  { name: "Mobile money", region: "Africa", detail: "Local payment options" },
  { name: "Digital wallets", region: "Global", detail: "Familiar checkout choices" },
];

export function IntegrationsSection() {
  return (
    <section id="payment-examples" className="relative overflow-hidden py-24 lg:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 top-24 size-96 rounded-full border border-primary/10 motion-safe:animate-[spin_36s_linear_infinite] motion-reduce:animate-none" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-36 size-72 rounded-full border border-primary/10 motion-safe:animate-[spin_28s_linear_infinite_reverse] motion-reduce:animate-none" />
      <div aria-hidden="true" className="pointer-events-none absolute right-24 top-1/3 size-2 rounded-full bg-primary shadow-[0_0_24px_var(--primary)] motion-safe:animate-pulse motion-reduce:animate-none" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-6 inline-flex items-center gap-3 text-sm font-mono text-muted-foreground"><span className="h-px w-8 bg-primary" />Payment, closer to home<span className="h-px w-8 bg-primary" /></span>
          <h2 className="mb-6 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Let customers pay<br />the way they know.</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">A checkout experience built around familiar local payment choices, so borders don&apos;t have to be a barrier to buying.</p>
        </div>
        <div role="region" aria-label="Local payment options" tabIndex={0} className="grid auto-cols-[82%] grid-flow-col snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 pb-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-2 sm:auto-cols-auto sm:grid-flow-row sm:overflow-visible sm:snap-none lg:grid-cols-4">
          {methods.map((method, index) => (
            <div key={method.name} className="payment-card-enter group relative snap-start overflow-hidden rounded-xl border border-foreground/10 bg-card/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card" style={{ animationDelay: `${index * 70}ms` }}>
              <span aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />
              <div className="relative mb-8 flex items-start justify-between gap-3"><span className="rounded-md border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary transition-transform duration-300 group-hover:scale-105">{method.name}</span><span className="text-xs font-mono text-muted-foreground">{method.region}</span></div>
              <p className="relative font-medium">{method.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-muted-foreground sm:hidden">Swipe to explore local payment options</p>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">Illustrative payment categories only. Specific methods, countries, settlement currencies, and payout availability will depend on local partners and regulatory requirements. Not all methods are currently available through this landing page.</p>
      </div>
    </section>
  );
}
