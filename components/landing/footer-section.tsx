import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  Explore: [
    { name: "For creators", href: "/for-creators" },
    { name: "For affiliates", href: "/for-affiliates" },
    { name: "How it works", href: "/how-it-works" },
  ],
  "Raqam": [
    { name: "Payment methods", href: "/payment-methods" },
    { name: "About Raqam", href: "/about" },
    { name: "Security & trust", href: "/security" },
    { name: "Privacy overview", href: "/privacy" },
    { name: "Product terms", href: "/terms" },
    { name: "Frequently asked questions", href: "/faq" },
  ],
};

export function FooterSection() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:py-20">
          <div>
            <a href="/" className="inline-flex items-center gap-2 font-display text-2xl tracking-tight" aria-label="Raqam home">Raqam<span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" /></a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">A simpler path for creators to sell digital products globally and receive earnings through local payout options.</p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h2 className="mb-5 text-sm font-medium">{title}</h2>
              <ul className="space-y-3">{links.map((link) => <li key={link.name}><a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{link.name}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Raqam. Payment coverage and payout availability vary by location.</p>
          <a href="/security" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">Read security notes<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
