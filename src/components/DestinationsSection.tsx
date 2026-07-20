import React, { useState } from 'react';
import { COUNTRIES } from '../data/visaData';
import { Country } from '../types';
import { Check, X, ShieldAlert, DollarSign, Wallet, Percent, Hourglass, Globe2 } from 'lucide-react';

interface DestinationsSectionProps {
  onSelectCountry: (countryName: string) => void;
  selectedCountryName: string | null;
  onCloseCountryModal: () => void;
}

export default function DestinationsSection({
  onSelectCountry,
  selectedCountryName,
  onCloseCountryModal
}: DestinationsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const selectedCountry = COUNTRIES.find(c => c.name === selectedCountryName);

  // Display first 8 countries by default, expand to all when toggle is clicked
  const displayedCountries = showAll ? COUNTRIES : COUNTRIES.slice(0, 8);

  return (
    <section className="w-full py-20 md:py-28 bg-white" id="countries">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-3.5 py-1.5 rounded inline-block">
            Choose Your Destination
          </span>
          <h2 className="text-3xl sm:text-4.5xl font-light text-brand-blue tracking-tighter mt-3">
            Popular Destinations
          </h2>
          <p className="text-brand-blue/70 text-xs mt-2">
            Click on any country to explore immigration streams, processing times, and financial prerequisites.
          </p>
        </div>

        {/* Flag Card Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {displayedCountries.map((c) => (
            <div
              key={c.code}
              onClick={() => onSelectCountry(c.name)}
              className="bg-white hover:bg-brand-blue-light/30 border border-brand-blue/10 rounded p-4 flex flex-col items-center text-center transition-all cursor-pointer shadow-md hover:scale-[1.03] active:scale-[0.98] group"
            >
              {/* Country Flag Container */}
              <div className="relative w-16 h-11 mb-3 rounded overflow-hidden shadow-xs border border-brand-blue/10 group-hover:scale-105 transition-all">
                <img
                  src={`https://flagcdn.com/h60/${c.code}.png`}
                  alt={`${c.name} flag`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="font-bold text-brand-blue group-hover:text-brand-gold transition-colors text-xs sm:text-sm">
                {c.name}
              </span>
              <span className="text-[9px] text-brand-blue/50 font-semibold tracking-wider uppercase mt-1">
                {c.region}
              </span>
            </div>
          ))}
        </div>

        {/* View All Toggle Button */}
        <div className="text-center mt-12">
          <button
            onClick={() => setShowAll(!showAll)}
            className="border border-brand-blue/20 hover:border-brand-gold text-brand-blue/80 hover:text-brand-gold font-bold px-6 py-2.5 rounded text-xs transition-all tracking-wider cursor-pointer active:scale-95 bg-white"
          >
            {showAll ? 'SHOW POPULAR COUNTRIES' : 'VIEW ALL COUNTRIES'}
          </button>
        </div>
      </div>

      {/* Country Guide detailed Modal */}
      {selectedCountry && (
        <div className="fixed inset-0 bg-brand-blue-dark/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-brand-blue/10 rounded shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200 text-brand-blue">
            {/* Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-brand-blue/10 p-5 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-8 rounded overflow-hidden shadow-xs border border-brand-blue/10 shrink-0">
                  <img
                    src={`https://flagcdn.com/w80/${selectedCountry.code}.png`}
                    alt={selectedCountry.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-md font-bold text-brand-blue tracking-tight">{selectedCountry.name} Immigration Guide</h3>
                  <p className="text-[10px] text-brand-blue/50 font-semibold uppercase">{selectedCountry.region}</p>
                </div>
              </div>
              <button
                onClick={onCloseCountryModal}
                className="p-1.5 hover:bg-brand-blue-light rounded-lg text-brand-blue/50 hover:text-brand-blue cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 space-y-6">
              <p className="text-brand-blue/80 text-xs leading-relaxed font-normal">{selectedCountry.description}</p>

              {/* Crucial stats grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-brand-blue-light/50 p-4 rounded border border-brand-blue/10 text-center">
                <div className="p-3">
                  <Percent className="w-4 h-4 text-brand-gold mx-auto mb-1.5" />
                  <p className="text-[9px] text-brand-blue/60 font-bold uppercase">Success Rate</p>
                  <p className="text-sm font-bold text-brand-blue mt-0.5">{selectedCountry.successRate}</p>
                </div>
                <div className="p-3">
                  <Hourglass className="w-4 h-4 text-brand-gold mx-auto mb-1.5" />
                  <p className="text-[9px] text-brand-blue/60 font-bold uppercase">Processing Time</p>
                  <p className="text-[10px] font-bold text-brand-blue mt-1 truncate">{selectedCountry.processingTime}</p>
                </div>
                <div className="p-3">
                  <Wallet className="w-4 h-4 text-brand-gold mx-auto mb-1.5" />
                  <p className="text-[9px] text-brand-blue/60 font-bold uppercase">Cost of Living</p>
                  <p className="text-[10px] font-bold text-brand-blue mt-1 truncate" title={selectedCountry.costOfLiving}>
                    {selectedCountry.costOfLiving.split(' ')[0] + ' ' + selectedCountry.costOfLiving.split(' ')[1] || 'Medium'}
                  </p>
                </div>
                <div className="p-3">
                  <DollarSign className="w-4 h-4 text-brand-gold mx-auto mb-1.5" />
                  <p className="text-[9px] text-brand-blue/60 font-bold uppercase">Average Salary</p>
                  <p className="text-[10px] font-bold text-brand-blue mt-1 truncate" title={selectedCountry.averageSalary}>
                    {selectedCountry.averageSalary.split(' ')[0] || 'High'}
                  </p>
                </div>
              </div>

              {/* Stream Details */}
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Offered Visa Programs</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCountry.visaTypesOffered.map((type, idx) => (
                    <span key={idx} className="bg-brand-gold/10 text-brand-gold text-[10px] font-bold px-3 py-1 rounded border border-brand-gold/20 tracking-wider">
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Specific Requirements by Stream (Study / Work / Travel) */}
              <div className="space-y-4 pt-2">
                <h4 className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Guideline Checklists</h4>
                <div className="space-y-3">
                  {/* Study Checklist */}
                  {selectedCountry.detailedRequirements.study && (
                    <div className="border border-brand-blue/10 bg-brand-blue-light/35 rounded p-4">
                      <div className="flex items-center gap-2 mb-2 text-brand-gold font-bold text-[10px] uppercase tracking-wider">
                        <span>🎓 Student Visa Checklist</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-blue/80">
                        {selectedCountry.detailedRequirements.study.map((r, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Work Checklist */}
                  {selectedCountry.detailedRequirements.work && (
                    <div className="border border-brand-blue/10 bg-brand-blue-light/35 rounded p-4">
                      <div className="flex items-center gap-2 mb-2 text-brand-gold font-bold text-[10px] uppercase tracking-wider">
                        <span>💼 Work Permit Checklist</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brand-blue/80">
                        {selectedCountry.detailedRequirements.work.map((r, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-brand-gold rounded-full"></span>
                            <span>{r}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-5 bg-brand-blue-light border-t border-brand-blue/10 flex flex-col sm:flex-row gap-3 items-center justify-between">
              <span className="text-[10px] text-brand-blue/60 font-medium">Official visa quotas and standards apply. Get assessed for exact chances.</span>
              <button
                onClick={() => {
                  onCloseCountryModal();
                  const target = document.getElementById('consultation');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold font-bold px-5 py-2.5 rounded text-xs border border-brand-gold/20 transition-colors cursor-pointer"
              >
                APPLY FOR {selectedCountry.name.toUpperCase()} VISA
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
