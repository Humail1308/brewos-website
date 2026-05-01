import GrainOverlay from "@/components/ui/GrainOverlay";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import PainPoints from "@/components/sections/PainPoints";
import Platform from "@/components/sections/Platform";
import UGCHub from "@/components/sections/UGCHub";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Fixed overlays */}
      <GrainOverlay />
      <ScrollProgress />
      <CustomCursor />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        {/* Hero + PainPoints share scroll zone */}
        <Hero />
        <PainPoints />
        <Platform />
        <UGCHub />
        <Pricing />
        <CTA />
      </main>

      <Footer />
    </>
  );
}