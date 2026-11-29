import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { IntegrationsSection } from "@/components/landing/integrations-section";
import { SecuritySection } from "@/components/landing/security-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";
import { PlatformPreview } from "@/components/landing/platform-preview";
import { CommerceTypes, FaqPreview, GlobalCommerce, GrowthPaths, PaymentEcosystem } from "@/components/landing/commerce-sections";

type HomeProps = {
  searchParams: Promise<{ workspace?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { workspace } = await searchParams;
  const initialRole = workspace === "affiliate" ? "affiliate" : "seller";

  return (
    <main id="top" className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      <HeroSection />
      <CommerceTypes />
      <PlatformPreview initialRole={initialRole} />
      <GrowthPaths />
      <HowItWorksSection />
      <PaymentEcosystem />
      <FeaturesSection />
      <GlobalCommerce />
      <IntegrationsSection />
      <SecuritySection />
      <FaqPreview />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
