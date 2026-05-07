import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import ServicesSection from "../components/ServicesSection";
import DifferentialSection from "../components/DifferentialSection";
import ProcessSection from "../components/ProcessSection";
import BeforeAfterSection from "../components/BeforeAfterSection";
import CTASection from "../components/CTASection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

const HERO_BG =
  "https://media.base44.com/images/public/69ceb5610ec6f8e3aca980f7/3eebba941_generated_5577a4f9.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-inter">
      <Navbar />
      <HeroSection bgImage={HERO_BG} />
      <AboutSection />
      <ServicesSection />
      <DifferentialSection />
      <ProcessSection />
      <BeforeAfterSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}
