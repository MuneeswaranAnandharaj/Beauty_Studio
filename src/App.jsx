import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrustStrip from './components/TrustStrip';
import LookbookSection from './components/LookbookSection';
import ServicesSection from './components/ServicesSection';
import PackagesSection from './components/PackagesSection';
import StoriesSection from './components/StoriesSection';
import FounderSection from './components/FounderSection';
import FaqSection from './components/FaqSection';
import InquirySection from './components/InquirySection';
import Footer from './components/Footer';

export default function App() {
  const [inquiryPrefill, setInquiryPrefill] = useState(null);

  function handleLookbookInquire(payload) {
    setInquiryPrefill({
      ...payload,
      replaceEvents: false,
      focusName: false,
      nonce: Date.now(),
    });
  }

  function handlePackageSelect(payload) {
    setInquiryPrefill({
      ...payload,
      replaceEvents: true,
      focusName: true,
      nonce: Date.now(),
    });
  }

  return (
    <div className="min-h-screen bg-nocturne text-ivory">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-templegold focus:text-nocturne focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <TrustStrip />
        <LookbookSection onInquireLook={handleLookbookInquire} />
        <ServicesSection />
        <PackagesSection onSelectPackage={handlePackageSelect} />
        <StoriesSection />
        <FounderSection />
        <FaqSection />
        <InquirySection
          prefill={inquiryPrefill}
          onClearPrefill={() => setInquiryPrefill(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
