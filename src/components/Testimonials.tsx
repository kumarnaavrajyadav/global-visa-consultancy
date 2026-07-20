import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/visaData';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="w-full py-20 md:py-28 bg-white border-t border-brand-blue/10" id="testimonials">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-[10px] font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-3.5 py-1.5 rounded inline-block">
            Client Success Stories
          </div>
          <h2 className="text-3xl sm:text-4.5xl font-light text-brand-blue tracking-tighter">
            What Our Clients Say About Us
          </h2>
          <p className="text-brand-blue/70 text-xs sm:text-sm font-normal">
            Trusted by professionals, students, and families. Here are real testimonials from people we assisted.
          </p>
        </div>

        {/* Desktop View: Multi-card row */}
        <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={t.id}
              className={`bg-white border rounded p-7 relative transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between shadow-md ${
                activeIdx === index ? 'border-brand-gold bg-brand-blue-light/20' : 'border-brand-blue/10'
              }`}
              onMouseEnter={() => setActiveIdx(index)}
            >
              {/* Giant quote decorator */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="w-12 h-12 text-brand-gold" />
              </div>

              <div>
                {/* Star rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4.5 h-4.5 fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-brand-blue/80 text-xs sm:text-sm font-light leading-relaxed mb-6 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-brand-blue/10">
                <img
                  src={t.avatarUrl}
                  alt={t.author}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover border border-brand-blue/15 shrink-0 shadow-xs"
                />
                <div>
                  <h4 className="font-bold text-brand-blue text-sm">{t.author}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-blue/50 mt-0.5 font-medium">
                    <img
                      src={`https://flagcdn.com/w40/${t.countryCode}.png`}
                      alt={t.countryOfMigration}
                      referrerPolicy="no-referrer"
                      className="w-3.5 h-2.5 object-cover rounded shadow-xs"
                    />
                    <span>{t.visaType} ({t.countryOfMigration})</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View: Slide-show card */}
        <div className="md:hidden block">
          <div className="bg-white border border-brand-blue/10 rounded p-6 relative flex flex-col justify-between min-h-[250px] shadow-md">
            <div className="absolute top-6 right-6 opacity-10">
              <Quote className="w-10 h-10 text-brand-gold" />
            </div>

            <div>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(TESTIMONIALS[activeIdx].rating)].map((_, idx) => (
                  <Star key={idx} className="w-4.5 h-4.5 fill-brand-gold text-brand-gold" />
                ))}
              </div>
              <p className="text-brand-blue/80 text-xs leading-relaxed mb-6 italic">
                "{TESTIMONIALS[activeIdx].quote}"
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-brand-blue/10">
              <img
                src={TESTIMONIALS[activeIdx].avatarUrl}
                alt={TESTIMONIALS[activeIdx].author}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />
              <div>
                <h4 className="font-bold text-brand-blue text-sm">{TESTIMONIALS[activeIdx].author}</h4>
                <div className="flex items-center gap-1.5 text-[10px] text-brand-blue/50 mt-0.5">
                  <img
                    src={`https://flagcdn.com/w40/${TESTIMONIALS[activeIdx].countryCode}.png`}
                    alt={TESTIMONIALS[activeIdx].countryOfMigration}
                    referrerPolicy="no-referrer"
                    className="w-3.5 h-2.5 object-cover rounded shadow-xs"
                  />
                  <span>{TESTIMONIALS[activeIdx].visaType} ({TESTIMONIALS[activeIdx].countryOfMigration})</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex items-center justify-center gap-2.5 mt-8">
          {TESTIMONIALS.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIdx(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                activeIdx === index ? 'bg-brand-gold w-6' : 'bg-brand-blue-light border border-brand-blue/15 hover:bg-brand-blue-light/70'
              }`}
              title={`View testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
