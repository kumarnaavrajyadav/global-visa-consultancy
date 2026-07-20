import React from 'react';
import { Send, ArrowRight, Plane, ShieldCheck, Landmark } from 'lucide-react';
import ConsultationForm from './ConsultationForm';

interface HeroProps {
  onOpenAssessment: () => void;
  scrollToSection: (id: string) => void;
}

export default function Hero({ onOpenAssessment, scrollToSection }: HeroProps) {
  return (
    <section className="relative w-full bg-brand-blue py-16 md:py-24 lg:py-28 overflow-hidden" id="hero">
      {/* Decorative Background Element from theme */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-brand-gold/5 to-transparent pointer-events-none"></div>

      {/* Stylized background grid pattern using gold lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(197,160,89,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(197,160,89,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50 pointer-events-none"></div>

      {/* Floating Elements / Airplane Decor */}
      <div className="absolute top-1/4 left-[45%] lg:left-[52%] animate-bounce duration-[4000ms] pointer-events-none hidden md:block">
        <div className="relative flex items-center gap-2 bg-brand-blue-dark/95 backdrop-blur-xs px-3.5 py-2 rounded shadow-2xl border border-brand-gold/20 rotate-12">
          <Plane className="w-3.5 h-3.5 text-brand-gold animate-pulse" />
          <span className="text-[9px] font-bold text-white/90 uppercase tracking-widest">Filing Active</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Content - taking 7 cols on lg */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center justify-center lg:justify-start gap-2 self-center lg:self-start bg-brand-gold/10 border border-brand-gold/20 px-4 py-2 rounded">
              <ShieldCheck className="w-4 h-4 text-brand-gold" />
              <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase">YOUR TRUSTED VISA & IMMIGRATION PARTNER</span>
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-7.5xl font-light tracking-tighter text-white leading-[1.05]">
                Work & Study. <br />
                <span className="italic font-serif text-brand-gold font-normal">Global Pathways</span> <br />
                Defined.
              </h1>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-[11px] font-bold tracking-widest text-white/70">
                <span>WORK VISA</span>
                <span className="hidden sm:inline text-brand-gold/40">•</span>
                <span>STUDY VISA</span>
                <span className="hidden sm:inline text-brand-gold/40">•</span>
                <span>TRAVEL VISA</span>
                <span className="hidden sm:inline text-brand-gold/40">•</span>
                <span className="text-brand-gold font-extrabold">YOUR FUTURE, OUR COMMITMENT</span>
              </div>

              <p className="text-sm sm:text-base text-white/80 max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
                We provide expert guidance, error-free visa filing, and end-to-end support for your visa, immigration, and global resettlement dreams. Over 25,000+ success stories worldwide.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenAssessment}
                className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-white font-bold px-8 py-4 rounded text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="flex items-center justify-center gap-2">
                  <span>APPLY NOW</span>
                  <Send className="w-3 h-3 rotate-45" />
                </span>
              </button>

              <button
                onClick={() => scrollToSection('services')}
                className="w-full sm:w-auto bg-transparent border border-white/20 text-white font-bold px-8 py-4 rounded text-xs uppercase tracking-widest hover:border-brand-gold hover:text-brand-gold transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>OUR SERVICES</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mock Visual Layout elements from the reference image */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/10 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 bg-brand-blue-dark rounded flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
                  🎒
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Study Permits</p>
                  <p className="text-[10px] text-white/50">Fast Track</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 bg-brand-blue-dark rounded flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
                  💼
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Work Permits</p>
                  <p className="text-[10px] text-white/50">Sponsor Search</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 text-white">
                <div className="w-9 h-9 bg-brand-blue-dark rounded flex items-center justify-center text-brand-gold shrink-0 border border-brand-gold/20">
                  🛂
                </div>
                <div>
                  <p className="text-xs font-bold text-white">100% Secure</p>
                  <p className="text-[10px] text-white/50">Regulated</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Consultation Form container */}
          <div className="lg:col-span-5 flex justify-center w-full z-10">
            <ConsultationForm embeddedInHero={true} />
          </div>
        </div>
      </div>
    </section>
  );
}
