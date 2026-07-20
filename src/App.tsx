import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import ServicesSection from './components/ServicesSection';
import DestinationsSection from './components/DestinationsSection';
import JobOpportunities from './components/JobOpportunities';
import Testimonials from './components/Testimonials';
import ConsultationForm from './components/ConsultationForm';
import AboutUs from './components/AboutUs';
import WhatsAppWidget from './components/WhatsAppWidget';
import EligibilityWizard from './components/EligibilityWizard';
import Footer from './components/Footer';

export default function App() {
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [selectedCountryName, setSelectedCountryName] = useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Listen to window scroll to update active nav state
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'countries', 'jobs', 'testimonials', 'consultation'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectCountry = (countryName: string) => {
    setSelectedCountryName(countryName);
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
  };

  return (
    <div className="min-h-screen bg-white text-brand-blue font-sans antialiased relative selection:bg-brand-blue selection:text-brand-gold">
      {/* Sticky Header with Dropdown bindings */}
      <Header
        onOpenAssessment={() => setIsAssessmentOpen(true)}
        onSelectCountry={handleSelectCountry}
        onSelectService={handleSelectService}
        activeSection={activeSection}
        scrollToSection={scrollToSection}
      />

      {/* Main Sections */}
      <main>
        {/* Hero Area */}
        <Hero
          onOpenAssessment={() => setIsAssessmentOpen(true)}
          scrollToSection={scrollToSection}
        />

        {/* Global Statistics */}
        <StatsBar />

        {/* Services / Pathways Cards */}
        <ServicesSection
          onSelectService={handleSelectService}
          selectedServiceId={selectedServiceId}
          onCloseServiceModal={() => setSelectedServiceId(null)}
        />

        {/* Popular Destinations flags */}
        <DestinationsSection
          onSelectCountry={handleSelectCountry}
          selectedCountryName={selectedCountryName}
          onCloseCountryModal={() => setSelectedCountryName(null)}
        />

        {/* Job Board & CV Sponsoring */}
        <JobOpportunities />

        {/* About Company section */}
        <AboutUs />

        {/* Success Stories Testimonial Carousel */}
        <Testimonials />

        {/* Explicit Form Submission / Enquiry Zone */}
        <section className="w-full py-16 md:py-24 bg-linear-to-b from-brand-blue-light/30 to-white border-t border-brand-blue/10" id="consultation">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column Description */}
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <span className="text-xs font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-3.5 py-1.5 rounded inline-block">
                  GET IN TOUCH
                </span>
                <h2 className="text-3xl sm:text-4.5xl font-extrabold text-brand-blue font-sans tracking-tight leading-tight">
                  Start Your Visa Application Process Today
                </h2>
                <p className="text-brand-blue/75 text-sm sm:text-base leading-relaxed">
                  Have a specific question about your study permit, work visa, or Permanent Residency? Our licensed legal counselors are ready to help you. Fill out the consultation request, and we will contact you immediately.
                </p>

                {/* Grid coordinates */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-2">
                  <div className="bg-white p-5 rounded border border-brand-blue/10 shadow-xs">
                    <p className="text-xs font-extrabold text-brand-blue/40 uppercase tracking-wider">Nepal Office</p>
                    <p className="text-sm font-bold text-brand-blue mt-1">Kathmandu, Nepal</p>
                    <p className="text-xs text-brand-blue/60 mt-0.5">+977 9708771755</p>
                  </div>
                  <div className="bg-white p-5 rounded border border-brand-blue/10 shadow-xs">
                    <p className="text-xs font-extrabold text-brand-blue/40 uppercase tracking-wider">Global Helpline</p>
                    <p className="text-sm font-bold text-brand-blue mt-1">International Support</p>
                    <p className="text-xs text-brand-blue/60 mt-0.5">+1 (672) 203-8131</p>
                  </div>
                </div>
              </div>

              {/* Right Column Form Card */}
              <div className="lg:col-span-6 flex justify-center w-full">
                <ConsultationForm embeddedInHero={false} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating vertical WhatsApp chat widget */}
      <WhatsAppWidget />

      {/* Interactive Scoreboard Eligibility Wizard popup modal */}
      <EligibilityWizard
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
      />

      {/* Comprehensive multi-column Footer */}
      <Footer
        onSelectCountry={handleSelectCountry}
        onSelectService={handleSelectService}
        scrollToSection={scrollToSection}
      />
    </div>
  );
}
