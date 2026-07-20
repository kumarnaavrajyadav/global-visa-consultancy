import React, { useState } from 'react';
import { GraduationCap, Briefcase, Plane, Users, Globe, FileCheck, ArrowRight, X, Clock, CheckCircle } from 'lucide-react';
import { SERVICES } from '../data/visaData';
import { VisaService } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
  selectedServiceId: string | null;
  onCloseServiceModal: () => void;
}

export default function ServicesSection({
  onSelectService,
  selectedServiceId,
  onCloseServiceModal
}: ServicesSectionProps) {
  const selectedService = SERVICES.find(s => s.id === selectedServiceId);

  const getIcon = (iconName: string, className = "w-6 h-6 text-amber-500") => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className={className} />;
      case 'Briefcase':
        return <Briefcase className={className} />;
      case 'Plane':
        return <Plane className={className} />;
      case 'Users':
        return <Users className={className} />;
      case 'Globe':
        return <Globe className={className} />;
      case 'FileCheck':
        return <FileCheck className={className} />;
      default:
        return <FileCheck className={className} />;
    }
  };

  return (
    <section className="w-full py-20 md:py-28 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-18 space-y-4">
          <div className="text-[10px] font-extrabold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-4 py-1.5 rounded inline-block">
            Our Expertise
          </div>
          <h2 className="text-3xl sm:text-5.5xl font-light text-brand-blue tracking-tighter">
            Comprehensive Visa & Pathways
          </h2>
          <p className="text-brand-blue/70 text-xs sm:text-sm max-w-xl mx-auto font-normal">
            Professional documentation, complete filing compliance, and legal mapping to guarantee high success rates.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              onClick={() => onSelectService(srv.id)}
              className="group bg-white rounded p-8 border border-brand-blue/10 shadow-md hover:border-brand-gold/40 transition-all cursor-pointer flex flex-col justify-between h-full relative overflow-hidden"
            >
              {/* Subtle group hover element decoration */}
              <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-brand-gold transition-all duration-300"></div>

              <div>
                <div className="mb-6 w-14 h-14 bg-brand-blue-light group-hover:bg-brand-blue rounded flex items-center justify-center transition-all duration-300 border border-brand-blue/5 group-hover:border-brand-blue">
                  {getIcon(srv.iconName, "w-6 h-6 text-brand-gold group-hover:text-white transition-colors duration-300")}
                </div>

                <h3 className="text-lg font-bold text-brand-blue mb-3 group-hover:text-brand-gold transition-colors font-display tracking-tight">
                  {srv.title}
                </h3>

                <p className="text-brand-blue/70 text-xs leading-relaxed mb-6 font-normal">
                  {srv.shortDescription}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-bold text-brand-gold group-hover:gap-2.5 transition-all uppercase tracking-wider">
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detailed Information Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-brand-blue-dark/60 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-brand-blue/10 rounded shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200 text-brand-blue">
            {/* Modal top accent */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-brand-blue/10 p-5 flex justify-between items-center z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-blue-light rounded flex items-center justify-center border border-brand-blue/5 text-brand-gold">
                  {getIcon(selectedService.iconName, "w-5 h-5 text-brand-gold")}
                </div>
                <div>
                  <h3 className="text-md font-bold text-brand-blue tracking-tight">{selectedService.title} Details</h3>
                  <div className="flex items-center gap-1.5 text-xs text-brand-blue/60 mt-0.5">
                    <Clock className="w-3.5 h-3.5 text-brand-blue/40" />
                    <span>Processing: {selectedService.processingTime}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={onCloseServiceModal}
                className="p-1.5 hover:bg-brand-blue-light rounded-lg text-brand-blue/50 hover:text-brand-blue cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Overview</h4>
                <p className="text-brand-blue/80 text-xs leading-relaxed font-normal">{selectedService.longDescription}</p>
              </div>

              {/* Benefits */}
              <div className="space-y-3 bg-brand-blue-light/55 p-6 rounded border border-brand-blue/10">
                <h4 className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">Key Benefits</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-brand-blue/80 font-normal">
                      <CheckCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Requirements */}
              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Required Checklist</h4>
                <div className="space-y-2">
                  {selectedService.requirements.map((req, i) => (
                    <div key={i} className="flex items-start gap-3 bg-white p-4 rounded border border-brand-blue/10 text-xs text-brand-blue/80 font-normal">
                      <span className="w-5 h-5 bg-brand-gold/10 text-brand-gold border border-brand-gold/20 font-bold rounded flex items-center justify-center text-[9px] shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{req}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 bg-brand-blue-light border-t border-brand-blue/10 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-[10px] text-brand-blue/60 font-medium">Free basic counselling included with every assessment request.</span>
              <button
                onClick={() => {
                  onCloseServiceModal();
                  const target = document.getElementById('consultation');
                  if (target) target.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold font-bold px-6 py-3 rounded text-xs uppercase tracking-widest border border-brand-gold/20 transition-colors cursor-pointer"
              >
                APPLY FOR {selectedService.title.toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
