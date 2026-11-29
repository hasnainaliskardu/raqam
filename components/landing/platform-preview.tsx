"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowDownLeft, ArrowUpRight, BadgeCheck, Banknote, ChevronDown, CircleHelp, CreditCard, LayoutDashboard, Package, ShoppingBag, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChartContainer } from "@/components/ui/chart";

const views = {
  seller: {
    role: "Seller workspace",
    stats: [["Total revenue", "$24,680", "+12.8%"], ["Total orders", "1,248", "+8.2%"], ["Active products", "18", "Across 3 stores"], ["Available balance", "$8,420", "Demo balance"]],
    nav: ["Overview", "Products", "Orders", "Storefront", "Affiliates", "Analytics"],
    activity: [["Creator toolkit", "Digital product", "$48.00"], ["Design systems bundle", "Digital product", "$29.00"], ["Growth playbook", "Course", "$89.00"]],
  },
  affiliate: {
    role: "Affiliate workspace",
    stats: [["Total earnings", "$8,240", "+18.4%"], ["Pending commissions", "$1,180", "12 conversions"], ["Total clicks", "12,840", "+9.6%"], ["Available balance", "$2,640", "Demo balance"]],
    nav: ["Overview", "Discover", "Campaigns", "Affiliate links", "Commissions", "Payouts"],
    activity: [["Creator toolkit", "48 conversions", "$1,152.00"], ["Design systems bundle", "26 conversions", "$754.00"], ["Growth playbook", "12 conversions", "$534.00"]],
  },
};

const chartData = [
  { month: "Jan", revenue: 18 }, { month: "Feb", revenue: 24 }, { month: "Mar", revenue: 21 },
  { month: "Apr", revenue: 32 }, { month: "May", revenue: 29 }, { month: "Jun", revenue: 44 },
  { month: "Jul", revenue: 39 }, { month: "Aug", revenue: 58 }, { month: "Sep", revenue: 53 },
  { month: "Oct", revenue: 67 }, { month: "Nov", revenue: 62 }, { month: "Dec", revenue: 82 },
];

const chartConfig = { revenue: { label: "Revenue", color: "var(--chart-1)" } };

export function PlatformPreview({ initialRole }: { initialRole: "seller" | "affiliate" }) {
  const role = initialRole;
  const data = views[role];

  return (
    <section id="platform-preview" className="relative overflow-hidden py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-3 text-sm font-mono text-muted-foreground"><span className="h-px w-8 bg-primary" />A product preview</span>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl lg:text-6xl">Everything you need to<br className="hidden sm:block" /> sell, manage, and grow.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">One platform to manage products, sales, affiliates, commissions, and earnings.</p>
        </div>
        <nav className="mx-auto mb-6 flex w-fit gap-1 rounded-full border border-border bg-card p-1" aria-label="Choose dashboard preview">
          {(["seller", "affiliate"] as const).map((option) => <a key={option} href={`/?workspace=${option}#platform-preview`} aria-current={role === option ? "page" : undefined} className={`rounded-full px-5 py-2.5 text-sm transition-colors ${role === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{option === "seller" ? "Seller" : "Affiliate"}</a>)}
        </nav>
        <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-accent/30 shadow-2xl shadow-primary/5">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-xl bg-primary/15 text-primary"><LayoutDashboard className="size-4" /></div><div><p className="text-sm font-semibold">Raqam</p><p className="text-xs text-muted-foreground">{data.role} · Demo data</p></div></div>
            <div className="flex items-center gap-3"><span className="hidden rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs text-primary sm:inline-flex">Preview only</span><div className="grid size-9 place-items-center rounded-full bg-muted text-xs font-semibold">RA</div></div>
          </div>
          <div className="grid min-h-[590px] min-w-0 lg:grid-cols-[190px_minmax(0,1fr)]">
            <aside className="hidden border-r border-border p-4 lg:block">
              <p className="mb-3 px-2 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground">Workspace</p>
              <div className="flex flex-col gap-1">{data.nav.map((item, index) => <button key={item} type="button" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition-colors ${index === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}><span className="size-1.5 rounded-full bg-current" />{item}</button>)}</div>
              <div className="mt-8 rounded-xl border border-border bg-background/60 p-3"><p className="text-xs font-medium">Need a hand?</p><p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">Get help setting up your workspace.</p><CircleHelp className="mt-3 size-4 text-primary" /></div>
            </aside>
            <div className="min-w-0 p-4 sm:p-6 lg:p-8">
              <div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs text-muted-foreground">Good morning, Alex</p><h3 className="mt-1 font-display text-2xl">Your business at a glance</h3></div><button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground">Last 12 months <ChevronDown className="size-3" /></button></div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{data.stats.map(([label, value, change], index) => <div key={label} className="rounded-xl border border-border bg-background/50 p-4 transition-transform hover:-translate-y-0.5"><div className="flex items-center justify-between"><p className="text-xs text-muted-foreground">{label}</p><span className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary">{[Banknote, ShoppingBag, Package, Wallet].map((Icon, i) => index === i ? <Icon key={i} className="size-3.5" /> : null)}</span></div><p className="mt-3 font-display text-2xl tabular-nums">{value}</p><p className="mt-1 text-[11px] text-primary">{change}</p></div>)}</div>
              <div className="mt-4 grid gap-4 xl:grid-cols-[1.6fr_1fr]">
                <div className="min-w-0 rounded-xl border border-border bg-background/50 p-4 sm:p-5"><div className="flex items-start justify-between"><div><p className="text-sm font-medium">Revenue overview</p><p className="mt-1 text-xs text-muted-foreground">A sample of your performance over time</p></div><span className="text-xs text-primary">+18.6%</span></div><ChartContainer config={chartConfig} className="mt-4 h-[205px] w-full aspect-auto"><AreaChart data={chartData} margin={{ left: -20, right: 4, top: 10 }}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-revenue)" stopOpacity={0.28} /><stop offset="100%" stopColor="var(--color-revenue)" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 4" /><XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} /><YAxis hide domain={[0, 100]} /><Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--foreground)" }} formatter={(value) => [`$${value}k`, "Demo revenue"]} /><Area type="monotone" dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={2.5} fill="url(#revenueFill)" /></AreaChart></ChartContainer></div>
                <div className="rounded-xl border border-border bg-background/50 p-4 sm:p-5"><div className="flex items-start justify-between"><div><p className="text-sm font-medium">{role === "seller" ? "Recent transactions" : "Top campaigns"}</p><p className="mt-1 text-xs text-muted-foreground">Sample activity</p></div><button type="button" className="text-xs text-primary">View all</button></div><div className="mt-4 flex flex-col gap-4">{data.activity.map(([name, detail, value], index) => <div key={name} className="flex items-center gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-muted text-muted-foreground">{index === 0 ? <CreditCard className="size-4" /> : <Users className="size-4" />}</span><div className="min-w-0 flex-1"><p className="truncate text-xs font-medium">{name}</p><p className="mt-1 truncate text-[10px] text-muted-foreground">{detail}</p></div><p className="text-xs font-medium">{role === "seller" ? "+" : ""}{value}</p></div>)}</div><div className="mt-5 rounded-lg border border-dashed border-border p-3"><p className="text-[10px] leading-relaxed text-muted-foreground">Illustrative figures only. This is not a financial account or a live transaction history.</p></div></div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3"><div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-4"><span className="grid size-9 place-items-center rounded-lg bg-emerald-500/10 text-emerald-500"><BadgeCheck className="size-4" /></span><div><p className="text-xs font-medium">{role === "seller" ? "Affiliate activity" : "Active campaigns"}</p><p className="mt-1 text-[11px] text-muted-foreground">{role === "seller" ? "24 active partners" : "8 opportunities"}</p></div><ArrowUpRight className="ml-auto size-4 text-muted-foreground" /></div><div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-4"><span className="grid size-9 place-items-center rounded-lg bg-primary/10 text-primary"><Wallet className="size-4" /></span><div><p className="text-xs font-medium">Pending payouts</p><p className="mt-1 text-[11px] text-muted-foreground">$1,240 · illustrative</p></div><ArrowDownLeft className="ml-auto size-4 text-muted-foreground" /></div><div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-4"><span className="grid size-9 place-items-center rounded-lg bg-sky-500/10 text-sky-500"><Users className="size-4" /></span><div><p className="text-xs font-medium">Commission overview</p><p className="mt-1 text-[11px] text-muted-foreground">$3,820 earned · sample</p></div><ArrowUpRight className="ml-auto size-4 text-muted-foreground" /></div></div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">All dashboard values are illustrative demo data—not real accounts, payments, or user activity.</p>
        <div className="mt-8 text-center"><Button className="rounded-full bg-foreground text-background hover:bg-foreground/90" asChild><a href="/early-access">Get early access</a></Button></div>
      </div>
    </section>
  );
}
