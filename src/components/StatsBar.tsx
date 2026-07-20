import React from 'react';
import { Award, Heart, Globe2, Percent, Briefcase } from 'lucide-react';
import { STATS } from '../data/visaData';

export default function StatsBar() {
  const getIcon = (label: string) => {
    if (label.includes('Experience')) return <Award className="w-5 h-5 text-brand-gold" />;
    if (label.includes('Clients')) return <Heart className="w-5 h-5 text-brand-gold" />;
    if (label.includes('Countries')) return <Globe2 className="w-5 h-5 text-brand-gold" />;
    if (label.includes('Success')) return <Percent className="w-5 h-5 text-brand-gold" />;
    if (label.includes('Job')) return <Briefcase className="w-5 h-5 text-brand-gold" />;
    return <Award className="w-5 h-5 text-brand-gold" />;
  };

  return (
    <section className="w-full bg-brand-blue-dark text-white py-14 border-y border-brand-gold/10" id="stats-bar">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-4 items-center divide-y md:divide-y-0 md:divide-x divide-brand-gold/10">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center text-center px-4 ${idx > 1 ? 'col-span-1' : 'col-span-1'} ${idx === 4 ? 'col-span-2 md:col-span-1' : ''} pt-6 md:pt-0`}
            >
              <div className="mb-3 bg-brand-blue p-2.5 rounded border border-brand-gold/20 shadow-inner">
                {getIcon(stat.label)}
              </div>
              <span className="text-3xl sm:text-4.5xl font-light text-brand-gold tracking-tighter">
                {stat.value}
              </span>
              <span className="text-[10px] font-bold text-white/70 mt-1.5 uppercase tracking-[0.2em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
