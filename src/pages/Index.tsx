import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/features/hero/HeroSection";
import PropertiesSection from "@/components/features/properties/PropertiesSection";

import LocationsSection from "@/components/features/locations/LocationsSection";
import PresaleSection from "@/components/features/presale/PresaleSection";

import TestimonialsSection from "@/components/features/testimonials/TestimonialsSection";
import CTASection from "@/components/features/cta/CTASection";
import ExploreSection from "@/components/features/explore/ExploreSection";
import ProjectsShowcase from "@/components/features/projects/ProjectsShowcase";

const Index = () => {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProjectsShowcase />
      <PropertiesSection />
      
      <LocationsSection />
      <PresaleSection />
      
      <TestimonialsSection />
      <CTASection />
      <ExploreSection />
      <Footer />
    </main>
  );
};

export default Index;
