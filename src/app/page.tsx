import { HeroSection } from "@/components/home/sections/HeroSection";
import { AboutSection } from "@/components/home/sections/AboutSection";
import { RoomsSection } from "@/components/home/sections/RoomsSection";
import { FacilitiesSection } from "@/components/home/sections/FacilitiesSection";
import { PropertySection } from "@/components/home/sections/PropertySection";
import { TestimonialsSection } from "@/components/home/sections/TestimonialsSection";
import { FaqSection } from "@/components/home/sections/FaqSection";
import { ContactCtaSection } from "@/components/home/sections/ContactCtaSection";
import { HomeAnimations } from "@/components/home/HomeAnimations";
import { ContactStrip } from "@/components/home/sections/ContactStrip";

export default function Home() {
  return (
    <main className="home-page-main">
      <HomeAnimations>
        <HeroSection />
        <ContactStrip />
        <AboutSection />
        <RoomsSection />
        <FacilitiesSection />
        <PropertySection />
        <TestimonialsSection />
        <FaqSection />
        <ContactCtaSection />
      </HomeAnimations>
    </main>
  );
}
