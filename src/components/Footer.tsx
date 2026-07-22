import React, { useState } from 'react';
import { Phone, Mail, MapPin, Globe, Facebook, Instagram, Linkedin, Youtube, CheckCircle, Send } from 'lucide-react';
import { SERVICES, COUNTRIES } from '../data/visaData';
import Logo from './Logo';

interface FooterProps {
  onSelectCountry: (countryName: string) => void;
  onSelectService: (serviceId: string) => void;
  scrollToSection: (id: string) => void;
}

export default function Footer({ onSelectCountry, onSelectService, scrollToSection }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsletterLoading(true);
    fetch('/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: newsletterEmail })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to subscribe.');
        }
        return data;
      })
      .then(() => {
        setNewsletterLoading(false);
        setNewsletterSuccess(true);
        setNewsletterEmail('');
      })
      .catch((err) => {
        setNewsletterLoading(false);
        alert(err.message || 'Something went wrong. Please try again.');
      });
  };

  return (
    <footer className="w-full bg-brand-blue-dark text-white/75 border-t border-brand-blue/15 text-xs animate-in fade-in" id="footer">
      {/* Upper footer content */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
        {/* Col 1: Brand & About - taking 4 cols on lg */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Logo size={44} className="hover:scale-105 transition-transform duration-300" />
            <div>
              <p className="font-bold text-white text-base tracking-tight leading-none">
                <span className="text-white/60 font-light text-sm">insta</span>GLOBAL
              </p>
              <p className="text-[9px] text-brand-gold font-bold uppercase tracking-wider mt-1">
                Visa Service
              </p>
            </div>
          </div>

          <p className="text-white/60 leading-relaxed text-xs font-normal">
            We are a trusted visa & immigration consultancy agency. Our team provides highly structured, verified, and honest consulting solutions to secure your academic and professional futures.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-brand-blue hover:bg-brand-gold rounded flex items-center justify-center text-white hover:text-brand-blue border border-white/10 hover:border-brand-gold transition-all">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-brand-blue hover:bg-brand-gold rounded flex items-center justify-center text-white hover:text-brand-blue border border-white/10 hover:border-brand-gold transition-all">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-brand-blue hover:bg-brand-gold rounded flex items-center justify-center text-white hover:text-brand-blue border border-white/10 hover:border-brand-gold transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-brand-blue hover:bg-brand-gold rounded flex items-center justify-center text-white hover:text-brand-blue border border-white/10 hover:border-brand-gold transition-all">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links - taking 2 cols on lg */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-brand-gold pl-2">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => scrollToSection('about')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                Services
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('countries')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                Countries
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('jobs')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                Job Opportunities
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('testimonials')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                Success Stories
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('consultation-form-card')} className="hover:text-brand-gold transition-colors block text-left cursor-pointer text-white/70">
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Our Services - taking 2 cols on lg */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-brand-gold pl-2">Our Services</h4>
          <ul className="space-y-2 text-xs">
            {SERVICES.map((srv) => (
              <li key={srv.id}>
                <button
                  onClick={() => onSelectService(srv.id)}
                  className="hover:text-brand-gold transition-colors block text-left cursor-pointer truncate w-full text-white/70"
                >
                  {srv.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact Info - taking 2 cols on lg */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-brand-gold pl-2">Contact Info</h4>
          <ul className="space-y-3.5 text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span>Kathmandu, Nepal</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <div className="space-y-1">
                <a href="tel:+9779708771755" className="hover:text-white transition-colors block">+977 970-8551755</a>
                <a href="tel:+16722038131" className="hover:text-white transition-colors block">+1 (672) 203-8131</a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <a href="mailto:globalvisaconsultancy96@gmail.com" className="hover:text-white transition-colors break-all">
                globalvisaconsultancy96@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Globe className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <a href="https://www.globalvisaconsultancy.com" className="hover:text-white transition-colors">
                www.globalvisaconsultancy.com
              </a>
            </li>
          </ul>
        </div>

        {/* Col 5: Newsletter - taking 2 cols on lg */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-white font-bold tracking-wider uppercase text-xs border-l-2 border-brand-gold pl-2">Newsletter</h4>
          <p className="text-white/50 leading-normal text-[11px]">
            Subscribe to get latest updates, quota changes, and global visa news.
          </p>

          {newsletterSuccess ? (
            <div className="bg-brand-gold/10 border border-brand-gold/20 rounded p-3 text-brand-gold flex items-center gap-1.5 font-bold">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Your Email Address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-brand-blue border border-white/10 rounded px-3 py-2 text-[11px] text-white focus:outline-none focus:border-brand-gold placeholder-white/30"
              />
              <button
                type="submit"
                disabled={newsletterLoading}
                className="w-full bg-brand-gold hover:bg-brand-gold-light text-brand-blue font-bold py-2 rounded text-[11px] transition-colors cursor-pointer flex items-center justify-center gap-1 border border-brand-gold/10"
              >
                {newsletterLoading ? 'Subscribing...' : 'SUBSCRIBE'}
                <Send className="w-3 h-3 text-brand-blue" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Lower Copyright & Legal bar */}
      <div className="w-full bg-brand-blue-dark/95 border-t border-white/5 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-white/40 font-semibold tracking-wider">
          <p>© 2026 Global Visa Consultancy. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-brand-gold cursor-pointer transition-colors">Privacy Policy</span>
            <span>|</span>
            <span className="hover:text-brand-gold cursor-pointer transition-colors">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
