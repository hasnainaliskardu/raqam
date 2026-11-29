"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Globe2, Wallet } from "lucide-react";
import { AnimatedSphere } from "./animated-sphere";

const words = ["create", "sell", "grow", "earn", "get paid", "scale"];

export function HeroSection() {
  const isVisible = true;
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setWordIndex((prev) => (prev + 1) % words.length), 2400);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-16">
      <div className="pointer-events-none absolute right-[-12rem] top-1/2 h-[540px] w-[540px] -translate-y-1/2 opacity-30 lg:right-[-2rem] lg:h-[760px] lg:w-[760px]" aria-hidden="true">
        <AnimatedSphere />
      </div>
      <div className="pointer-events-none absolute inset-0 opacity-25" aria-hidden="true">
        {[...Array(8)].map((_, i) => <div key={`h-${i}`} className="absolute left-0 right-0 h-px bg-foreground/10" style={{ top: `${12.5 * (i + 1)}%` }} />)}
        {[...Array(12)].map((_, i) => <div key={`v-${i}`} className="absolute bottom-0 top-0 w-px bg-foreground/10" style={{ left: `${8.33 * (i + 1)}%` }} />)}
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-6 lg:px-12 lg:py-28">
        <div className={`mb-8 transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground"><span className="h-px w-8 bg-primary" />A simpler way to sell online, from anywhere</span>
        </div>
        <div className="mb-10">
          <h1 style={{ fontSize: "clamp(3rem, 12vw, 9rem)" }} className={`max-w-full font-display leading-[0.9] tracking-tight text-balance transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            <span className="block">Your business.</span>
            <span className="block">Your way to <span key={wordIndex} className="relative inline-block text-primary">{words[wordIndex].split("").map((char, i) => <span key={`${wordIndex}-${i}`} className="inline-block animate-char-in" style={{ animationDelay: `${i * 45}ms` }}>{char === " " ? "\u00a0" : char}</span>)}<span className="absolute -bottom-2 left-0 right-0 h-2 bg-primary/20" /></span></span>
          </h1>
        </div>
        <div className="grid items-end gap-10 lg:grid-cols-2 lg:gap-24">
          <p className={`max-w-xl text-lg leading-relaxed text-muted-foreground transition-all delay-200 duration-700 lg:text-xl ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
            Sell globally, build your own storefront, launch affiliate programs, and receive earnings through supported local payment methods.
          </p>
          <div className={`flex flex-col items-start gap-4 transition-all delay-300 duration-700 sm:flex-row ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
            <Button size="lg" className="group h-14 rounded-full bg-primary px-8 text-base text-primary-foreground hover:bg-primary/90" asChild><a href="/early-access">Get early access<ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></a></Button>
            <Button size="lg" variant="outline" className="h-14 rounded-full border-foreground/20 px-8 text-base hover:bg-foreground/5" asChild><a href="#platform-preview">Explore the platform</a></Button>
          </div>
        </div>
        <div className="mt-16 grid max-w-3xl grid-cols-3 border-y border-foreground/10 py-5 sm:mt-20">
          {[{ icon: Download, label: "Digital products" }, { icon: Globe2, label: "Global customers" }, { icon: Wallet, label: "Local payouts" }].map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-3 sm:text-sm"><Icon className="h-4 w-4 text-primary" />{label}</div>)}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-muted-foreground/80 sm:text-sm" aria-label="Illustrative payment method coverage">
          <span className="uppercase tracking-widest">Made for local commerce</span><span className="text-foreground/70">UPI</span><span className="text-foreground/70">Easypaisa</span><span className="text-foreground/70">JazzCash</span><span className="text-foreground/70">Paytm</span><span className="text-foreground/70">Bank transfer</span>
        </div>
        <p className="mt-3 max-w-2xl text-xs text-muted-foreground/70">Payment methods shown are examples of local options creators may want to support. Availability depends on country and payment partners.</p>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" aria-hidden="true" />
    </section>
  );
}
