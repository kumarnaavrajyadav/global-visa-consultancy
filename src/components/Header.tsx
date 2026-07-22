import React, { useState } from 'react';
import { Phone, Mail, Facebook, Instagram, Linkedin, Youtube, ChevronDown, Menu, X, Award } from 'lucide-react';
import { SERVICES, COUNTRIES } from '../data/visaData';
import Logo from './Logo';

interface HeaderProps {
  onOpenAssessment: () => void;
  onSelectCountry: (countryName: string) => void;
  onSelectService: (serviceId: string) => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

export default function Header({
  onOpenAssessment,
  onSelectCountry,
  onSelectService,
  activeSection,
  scrollToSection
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [countriesDropdown, setCountriesDropdown] = useState(false);

  return (
    <header className="w-full z-50 bg-white sticky top-0" id="main-header">
      {/* Top Contact Info Bar */}
      <div className="w-full bg-brand-blue text-white py-2.5 text-xs border-b border-brand-gold/20 font-medium tracking-wide">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-white/90">
            <a href="tel:+9779708551755" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span>+977 970-8551755</span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <a href="tel:+16722038131" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span>+1 (672) 203-8131</span>
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <a href="mailto:globalvisaconsultancy96@gmail.com" className="flex items-center gap-1.5 hover:text-brand-gold transition-colors">
              <Mail className="w-3.5 h-3.5 text-brand-gold" />
              <span>globalvisaconsultancy96@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/75 hidden sm:inline">Follow Us:</span>
            <div className="flex items-center gap-3 text-white/95">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full border-b border-brand-blue/10 bg-white/95 backdrop-blur-md text-brand-blue">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Logo size={52} className="hover:scale-105 transition-transform duration-300" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg sm:text-xl tracking-tight text-brand-blue font-sans">
                  <span className="text-brand-gold font-light">insta</span>GLOBAL
                </span>
                <span className="bg-brand-blue text-brand-gold text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider shrink-0">
                  Visa Service
                </span>
              </div>
              <div className="text-[10px] text-brand-blue/75 font-semibold tracking-wider uppercase flex items-center gap-1">
                <span>Your Trusted Immigration Partner</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7 font-semibold text-brand-blue/85 text-[13px] uppercase tracking-wider">
            <button
              onClick={() => scrollToSection('hero')}
              className={`hover:text-brand-gold transition-colors py-2 cursor-pointer ${activeSection === 'hero' ? 'text-brand-gold font-bold border-b-2 border-brand-gold' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`hover:text-brand-gold transition-colors py-2 cursor-pointer ${activeSection === 'about' ? 'text-brand-gold font-bold border-b-2 border-brand-gold' : ''}`}
            >
              About Us
            </button>

            {/* Services Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-brand-gold transition-colors cursor-pointer py-1">
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-brand-blue/40" />
              </button>
              {servicesDropdown && (
                <div className="absolute left-0 top-full bg-white border border-brand-blue/10 rounded-lg shadow-2xl py-2 w-56 z-50">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => {
                        onSelectService(srv.id);
                        setServicesDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-brand-blue-light text-brand-blue hover:text-brand-gold text-xs font-semibold block transition-colors cursor-pointer"
                    >
                      {srv.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Countries Dropdown */}
            <div
              className="relative py-2"
              onMouseEnter={() => setCountriesDropdown(true)}
              onMouseLeave={() => setCountriesDropdown(false)}
            >
              <button className="flex items-center gap-1 hover:text-brand-gold transition-colors cursor-pointer py-1">
                <span>Countries</span>
                <ChevronDown className="w-3.5 h-3.5 text-brand-blue/40" />
              </button>
              {countriesDropdown && (
                <div className="absolute left-0 top-full bg-white border border-brand-blue/10 rounded-lg shadow-2xl py-2 w-64 z-50 max-h-80 overflow-y-auto grid grid-cols-1">
                  {COUNTRIES.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => {
                        onSelectCountry(country.name);
                        setCountriesDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-brand-blue-light text-brand-blue hover:text-brand-gold text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <img
                        src={`https://flagcdn.com/w40/${country.code}.png`}
                        alt={country.name}
                        referrerPolicy="no-referrer"
                        className="w-5 h-3.5 object-cover rounded opacity-90"
                      />
                      <span>{country.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection('jobs')}
              className={`hover:text-brand-gold transition-colors py-2 cursor-pointer ${activeSection === 'jobs' ? 'text-brand-gold font-bold border-b-2 border-brand-gold' : ''}`}
            >
              Job Opportunities
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className={`hover:text-brand-gold transition-colors py-2 cursor-pointer ${activeSection === 'testimonials' ? 'text-brand-gold font-bold border-b-2 border-brand-gold' : ''}`}
            >
              Success Stories
            </button>
            <button
              onClick={() => scrollToSection('consultation')}
              className={`hover:text-brand-gold transition-colors py-2 cursor-pointer ${activeSection === 'consultation' ? 'text-brand-gold font-bold border-b-2 border-brand-gold' : ''}`}
            >
              Contact Us
            </button>
          </div>

          {/* Desktop Right Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onOpenAssessment}
              className="bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold border border-brand-gold/20 font-bold px-6 py-3 rounded-lg text-xs uppercase tracking-widest transition-all shadow-md shadow-brand-blue/10 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              FREE ASSESSMENT
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-blue hover:bg-brand-blue-light rounded-lg cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-brand-blue/10 px-4 py-5 bg-white shadow-2xl space-y-3.5 flex flex-col animate-in fade-in slide-in-from-top-2 duration-200">
            <button
              onClick={() => {
                scrollToSection('hero');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-brand-blue hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-semibold transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => {
                scrollToSection('about');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-brand-blue hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-semibold transition-colors"
            >
              About Us
            </button>

            {/* Mobile Services Collapse */}
            <div className="border-l border-brand-blue/10 pl-3 space-y-1.5">
              <div className="text-[10px] font-bold text-brand-blue/40 uppercase tracking-wider px-3 py-1">Our Services</div>
              {SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  onClick={() => {
                    onSelectService(srv.id);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-1.5 text-brand-blue/80 hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-medium transition-colors block"
                >
                  {srv.title}
                </button>
              ))}
            </div>

            {/* Mobile Countries Collapse */}
            <div className="border-l border-brand-blue/10 pl-3 space-y-1.5">
              <div className="text-[10px] font-bold text-brand-blue/40 uppercase tracking-wider px-3 py-1">Popular Destinations</div>
              <div className="grid grid-cols-2 gap-1 max-h-40 overflow-y-auto">
                {COUNTRIES.map((country) => (
                  <button
                    key={country.code}
                    onClick={() => {
                      onSelectCountry(country.name);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-3 py-1.5 text-brand-blue/80 hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm transition-colors flex items-center gap-1.5"
                  >
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      alt={country.name}
                      referrerPolicy="no-referrer"
                      className="w-4 h-3 object-cover rounded opacity-90"
                    />
                    <span>{country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                scrollToSection('jobs');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-brand-blue hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-semibold transition-colors"
            >
              Job Opportunities
            </button>
            <button
              onClick={() => {
                scrollToSection('testimonials');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-brand-blue hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-semibold transition-colors"
            >
              Success Stories
            </button>
            <button
              onClick={() => {
                scrollToSection('consultation');
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-brand-blue hover:bg-brand-blue-light hover:text-brand-gold rounded-lg text-sm font-semibold transition-colors"
            >
              Contact Us
            </button>

            <button
              onClick={() => {
                onOpenAssessment();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-brand-gold hover:bg-brand-gold-dark text-white font-bold py-3.5 rounded-lg text-center text-xs uppercase tracking-wider block"
            >
              FREE ASSESSMENT
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
