import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ProgramsSection from "@/components/ProgramsSection";
import WhySection from "@/components/WhySection";
import LearningJourney from "@/components/LearningJourney";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <ProgramsSection />
      <WhySection />
      <LearningJourney />
      <Founder />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
