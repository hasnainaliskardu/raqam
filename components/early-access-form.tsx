"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const userTypes = ["Digital Creator", "Freelancer", "Business Owner", "E-commerce Seller", "Affiliate Marketer", "Other"];
const useCases = ["Selling Digital Products", "Selling Physical Products", "Building an Affiliate Program", "Promoting Products and Earning Commissions", "Receiving International Payments", "Exploring the Platform"];
const countries = ["Pakistan", "India", "Bangladesh", "United Arab Emirates", "Nigeria", "Kenya", "South Africa", "Indonesia", "United Kingdom", "United States", "Other"];

export function EarlyAccessForm() {
  const [selectedUses, setSelectedUses] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const fullName = String(formData.get("full_name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const country = String(formData.get("country") || "");
    const userType = String(formData.get("user_type") || "");
    const hasConsent = formData.get("consent") === "on";
    const requestedSource = new URLSearchParams(window.location.search).get("utm_source") || "direct";
    const leadSource = requestedSource.replace(/[^a-z0-9._-]/gi, "").slice(0, 100) || "direct";

    if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !country || !userTypes.includes(userType) || selectedUses.length === 0 || !hasConsent) {
      setErrorMessage("Please check each field, choose at least one intended use, and agree to the privacy overview.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      setErrorMessage("Registration is temporarily unavailable. Please try again later.");
      setStatus("error");
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const { error } = await supabase.from("early_access_signups").insert({
      full_name: fullName,
      email,
      country,
      user_type: userType,
      intended_use: selectedUses,
      consent: true,
      lead_source: leadSource,
    });

    if (error?.code === "23505") {
      setStatus("success");
      form.reset();
      setSelectedUses([]);
      return;
    }

    if (error) {
      setErrorMessage("We couldn’t save your registration just now. Please try again.");
      setStatus("error");
      return;
    }

    setStatus("success");
    form.reset();
    setSelectedUses([]);
  }

  if (status === "success") return <div className="rounded-2xl border border-primary/25 bg-card p-8 text-center sm:p-12"><span className="mx-auto grid size-14 place-items-center rounded-full bg-primary/15 text-primary"><Check className="size-6"/></span><h2 className="mt-6 font-display text-3xl">You&apos;re on the list!</h2><p className="mx-auto mt-3 max-w-md text-muted-foreground">Thank you for your interest in Raqam. We&apos;ll keep you updated as we prepare for launch.</p><Button variant="outline" className="mt-7 rounded-full" onClick={() => setStatus("idle")}>Add another registration</Button></div>;

  return <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-5 sm:p-8" noValidate>
    <div className="grid gap-5 sm:grid-cols-2">
      <label className="flex flex-col gap-2 text-sm"><span className="font-medium">Full name</span><input required minLength={2} maxLength={120} name="full_name" autoComplete="name" className="h-12 rounded-lg border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Your name" /></label>
      <label className="flex flex-col gap-2 text-sm"><span className="font-medium">Email address</span><input required type="email" maxLength={320} name="email" autoComplete="email" className="h-12 rounded-lg border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="you@example.com" /></label>
      <label className="flex flex-col gap-2 text-sm"><span className="font-medium">Country or region</span><select required name="country" defaultValue="" className="h-12 rounded-lg border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"><option value="" disabled>Select your country</option>{countries.map((country) => <option key={country} value={country}>{country}</option>)}</select></label>
      <label className="flex flex-col gap-2 text-sm"><span className="font-medium">What best describes you?</span><select required name="user_type" defaultValue="" className="h-12 rounded-lg border border-input bg-background px-3 text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"><option value="" disabled>Choose one</option>{userTypes.map((type) => <option key={type} value={type}>{type}</option>)}</select></label>
    </div>
    <fieldset className="mt-6"><legend className="mb-3 text-sm font-medium">What would you like to use Raqam for? <span className="text-muted-foreground">(select all that apply)</span></legend><div className="grid gap-2 sm:grid-cols-2">{useCases.map((use) => { const checked = selectedUses.includes(use); return <label key={use} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 text-sm transition-colors ${checked ? "border-primary/50 bg-primary/10" : "border-border bg-background hover:border-primary/30"}`}><input type="checkbox" checked={checked} onChange={() => setSelectedUses((current) => checked ? current.filter((item) => item !== use) : [...current, use])} className="size-4 accent-[var(--primary)]"/><span>{use}</span></label>; })}</div></fieldset>
    <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted-foreground"><input required type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]"/><span>I agree to receive Raqam early-access updates and understand my details will be used as described in the <a href="/privacy" className="text-primary underline underline-offset-2">privacy overview</a>.</span></label>
    {status === "error" && <p role="alert" className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">{errorMessage}</p>}
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"><Button type="submit" disabled={status === "submitting"} className="h-12 rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">{status === "submitting" ? <><LoaderCircle className="mr-2 size-4 animate-spin"/>Submitting</> : <>Join early access<ArrowRight className="ml-2 size-4"/></>}</Button><p className="text-xs text-muted-foreground">No payment details needed. We&apos;ll only use your details for Raqam updates.</p></div>
  </form>;
}
