import { BossBar } from "@/components/sections/BossBar";
import { HeroV2 } from "@/components/sections/HeroV2";
import { ManifestoV2 } from "@/components/sections/ManifestoV2";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { CombatDemo } from "@/components/sections/CombatDemo";
import { FeaturesBento } from "@/components/sections/FeaturesBento";
import { PricingSection } from "@/components/sections/PricingSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <BossBar />
      <HeroV2 />
      <ManifestoV2 />
      <HowItWorks />
      <AppShowcase />
      <CombatDemo />
      <FeaturesBento />
      <PricingSection />
      <FinalCta />
      <Footer />
    </main>
  );
}
