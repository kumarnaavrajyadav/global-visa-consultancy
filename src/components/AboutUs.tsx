import React from 'react';
import { ShieldCheck, Users2, Trophy, Clock4, CheckCircle2 } from 'lucide-react';

export default function AboutUs() {
  const qualities = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-gold" />,
      title: 'Licensed & Authorized Agency',
      desc: 'Regulated consultants providing risk-free legal immigration strategies conforming to official standards.'
    },
    {
      icon: <Users2 className="w-5 h-5 text-brand-gold" />,
      title: 'Direct Corporate Alliances',
      desc: 'Strategic ties with global universities and authorized sponsoring employers around the globe.'
    },
    {
      icon: <Trophy className="w-5 h-5 text-brand-gold" />,
      title: '98% Visa Success Rate',
      desc: 'Our file audit department ensures perfect applications with zero margins of administrative rejection.'
    },
    {
      icon: <Clock4 className="w-5 h-5 text-brand-gold" />,
      title: 'Express Stream Processing',
      desc: 'Fast visa checks, priority scheduling, and direct liaison with immigration officers.'
    }
  ];

  return (
    <section className="w-full py-20 md:py-28 bg-white border-t border-brand-blue/10" id="about">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[10px] font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-3.5 py-1.5 rounded inline-block">
              WHO WE ARE
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-light text-brand-blue tracking-tighter leading-tight mt-3">
              Decades of Combined Experience in Global Relocation
            </h2>
            <p className="text-brand-blue/70 text-xs sm:text-sm font-normal leading-relaxed">
              Global Visa Consultancy was founded with a single mission: to provide authentic, highly structured, and hassle-free global relocation solutions. Whether you want to pursue premium education abroad, unlock life-changing career prospects, or travel the world with family, we provide unmatched counsel.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-blue/80 text-xs font-normal">Authorized study agent status for over 500+ global colleges.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-blue/80 text-xs font-normal">Certified legal file verification to ensure absolute error compliance.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-brand-gold shrink-0 mt-0.5" />
                <span className="text-brand-blue/80 text-xs font-normal">Personalized counseling session and customized flight preparation support.</span>
              </div>
            </div>
          </div>

          {/* Right Qualities Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {qualities.map((q, i) => (
              <div key={i} className="bg-white p-6 rounded border border-brand-blue/10 transition-all hover:border-brand-gold shadow-md">
                <div className="w-10 h-10 bg-brand-gold/10 rounded border border-brand-gold/20 flex items-center justify-center mb-4">
                  {q.icon}
                </div>
                <h3 className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-1.5">{q.title}</h3>
                <p className="text-xs text-brand-blue/60 leading-relaxed font-normal">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
