"use client";

import { BadgeCheck, CircleHelp, FileText, ShieldCheck } from "lucide-react";

const principles = [
  { icon: FileText, title: "Clear fees before checkout", description: "Understand the costs that apply to a sale before you publish your product." },
  { icon: CircleHelp, title: "Know what is supported", description: "Payment and payout availability can differ by country and provider. We will make supported routes clear." },
  { icon: BadgeCheck, title: "No surprise promises", description: "We will share partner details, settlement expectations, and eligibility as coverage is confirmed." },
  { icon: ShieldCheck, title: "Your products stay yours", description: "Build your own digital catalog and share your storefront with your audience." },
];

export function SecuritySection() {
  return (
    <section id="coverage" className="relative overflow-hidden bg-card/60 py-24 lg:py-32" aria-labelledby="clarity-heading">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12">
        <div>
          <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground"><span className="h-px w-8 bg-primary" />The details matter</span>
          <h2 id="clarity-heading" className="mb-6 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Clarity before<br />you commit.</h2>
          <p className="max-w-lg text-lg leading-relaxed text-muted-foreground">Payments cross borders, and the fine print matters. We want creators to understand their options, costs, and payout timelines before they start selling.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-xl border border-border bg-background/70 p-6">
              <Icon className="mb-6 h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mb-2 font-medium">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
