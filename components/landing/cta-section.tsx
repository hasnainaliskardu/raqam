import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section id="get-started" className="relative overflow-hidden py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <span className="mb-6 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground"><span className="h-px w-8 bg-primary" />A better way to sell is taking shape</span>
            <h2 className="mb-6 font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Make your next<br />sale feel closer.</h2>
            <p className="mb-9 max-w-xl text-lg leading-relaxed text-muted-foreground">Explore how a creator storefront can connect digital products, familiar checkout choices, and local payouts.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="group h-14 rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90" asChild><a href="/early-access">Get early access<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></a></Button>
              <Button size="lg" variant="outline" className="h-14 rounded-full border-foreground/20 px-8 text-base" asChild><a href="/payment-methods">Explore payment options</a></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
