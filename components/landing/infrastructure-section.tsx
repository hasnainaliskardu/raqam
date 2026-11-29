"use client";

import { ArrowDownToLine, Globe2, WalletCards } from "lucide-react";

const payoutSteps = [
  { number: "01", title: "Choose a checkout", detail: "Show your customer payment options that make sense where they live.", icon: WalletCards },
  { number: "02", title: "Make a sale", detail: "Share a product page and let buyers complete their purchase online.", icon: Globe2 },
  { number: "03", title: "Get your payout", detail: "Withdraw through supported payout routes for your country.", icon: ArrowDownToLine },
];

export function InfrastructureSection() {
  return (
    <section id="payouts" className="relative overflow-hidden py-24 lg:py-32" aria-labelledby="payouts-heading">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 lg:px-12">
        <div className="self-center">
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground"><span className="h-px w-8 bg-primary" />Built around how you get paid</span>
          <h2 id="payouts-heading" className="mb-6 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Your earnings,<br />closer to home.</h2>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">Selling globally should not mean payouts feel out of reach. Raqam is designed to make the path from customer checkout to creator payout easier to understand.</p>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Supported countries, currencies, providers, fees, and settlement times will be published before launch. They can vary by location.</p>
        </div>
        <div className="divide-y divide-border rounded-2xl border border-border bg-card/70">
          {payoutSteps.map(({ number, title, detail, icon: Icon }) => (
            <div key={number} className="group flex gap-5 p-6 transition-colors hover:bg-accent/30 sm:gap-7 sm:p-8">
              <span className="pt-1 font-mono text-xs text-muted-foreground">{number}</span>
              <div className="flex flex-1 items-start justify-between gap-4">
                <div><h3 className="mb-2 text-lg font-medium">{title}</h3><p className="max-w-md text-sm leading-relaxed text-muted-foreground">{detail}</p></div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-primary transition-transform group-hover:-translate-y-0.5"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
