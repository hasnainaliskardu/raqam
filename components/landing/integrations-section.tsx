"use client";

import { useEffect, useRef, useState } from "react";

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
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="payment-examples" ref={sectionRef} className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className={`mx-auto mb-14 max-w-3xl text-center transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
          <span className="mb-6 inline-flex items-center gap-3 text-sm font-mono text-muted-foreground"><span className="h-px w-8 bg-primary" />Payment, closer to home<span className="h-px w-8 bg-primary" /></span>
          <h2 className="mb-6 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Let customers pay<br />the way they know.</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">A checkout experience built around familiar local payment choices, so borders don&apos;t have to be a barrier to buying.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((method, index) => (
            <div key={method.name} className="group rounded-xl border border-foreground/10 bg-card/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card" style={{ transitionDelay: `${index * 45}ms` }}>
              <div className="mb-8 flex items-start justify-between gap-3"><span className="rounded-md border border-primary/20 bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">{method.name}</span><span className="text-xs font-mono text-muted-foreground">{method.region}</span></div>
              <p className="font-medium">{method.detail}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">Illustrative payment categories only. Specific methods, countries, settlement currencies, and payout availability will depend on local partners and regulatory requirements. Not all methods are currently available through this landing page.</p>
      </div>
    </section>
  );
}
