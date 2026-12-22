import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { CatalogSection } from './components/CatalogSection';
import { Favorites } from './components/Favorites';
import { VisitSection } from './components/VisitSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#1C1A18]">
      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <CatalogSection />
        <VisitSection />
        <ContactSection selectedOccasion="" />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <Favorites />
    </div>
  );
}
