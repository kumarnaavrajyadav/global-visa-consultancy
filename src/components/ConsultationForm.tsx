import React, { useState } from 'react';
import { Send, CheckCircle2, Lock, Calendar, PhoneCall, ShieldCheck } from 'lucide-react';

interface ConsultationFormProps {
  embeddedInHero?: boolean;
}

export default function ConsultationForm({ embeddedInHero = false }: ConsultationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneCode: '+977',
    phone: '',
    visaType: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceNum, setReferenceNum] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.visaType) {
      alert('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    fetch('/api/send-consultation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to submit enquiry.');
        }
        return data;
      })
      .then((data) => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setReferenceNum(data.referenceNum || 'GVC-' + Math.floor(100000 + Math.random() * 900000));
      })
      .catch((err) => {
        setIsSubmitting(false);
        alert(err.message || 'Something went wrong. Please try again.');
      });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phoneCode: '+977',
      phone: '',
      visaType: '',
      message: ''
    });
    setIsSuccess(false);
  };

  const countriesWithCodes = [
    { code: '+977', name: 'Nepal (NP)' },
    { code: '+1', name: 'USA/Canada (US/CA)' },
    { code: '+91', name: 'India (IN)' },
    { code: '+44', name: 'UK (GB)' },
    { code: '+61', name: 'Australia (AU)' },
    { code: '+971', name: 'UAE (AE)' },
    { code: '+49', name: 'Germany (DE)' }
  ];

  const cardClasses = embeddedInHero
    ? "bg-white/95 backdrop-blur-md rounded shadow-2xl p-6 md:p-8 border border-brand-blue/15 max-w-md w-full relative overflow-hidden text-brand-blue"
    : "bg-white rounded shadow-2xl p-8 border border-brand-blue/15 max-w-xl w-full mx-auto relative overflow-hidden text-brand-blue";

  return (
    <div className={cardClasses} id="consultation-form-card">
      {/* Decorative accent top line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gold"></div>

      {isSuccess ? (
        <div className="py-8 text-center flex flex-col items-center justify-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
          <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold border border-brand-gold/20">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <h3 className="text-2xl font-light text-brand-blue tracking-tight animate-pulse duration-[8000ms]">Enquiry Submitted!</h3>
            <p className="text-brand-blue/70 text-sm mt-2 max-w-sm mx-auto">
              Thank you, <strong className="text-brand-blue font-semibold">{formData.name}</strong>. One of our senior visa consultants will reach out to you within 24 hours.
            </p>
          </div>

          <div className="w-full bg-brand-blue-light/50 rounded p-5 border border-brand-blue/10 text-left space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-brand-blue/60 font-medium">Reference Number:</span>
              <span className="font-mono font-bold text-brand-gold tracking-wider text-sm">{referenceNum}</span>
            </div>
            <div className="h-px bg-brand-blue/10"></div>
            <div className="flex items-start gap-2.5 text-xs text-brand-blue/80">
              <Calendar className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-brand-blue">Priority Callback Scheduled</p>
                <p className="text-brand-blue/60 mt-0.5">Expect a call/WhatsApp on {formData.phoneCode} {formData.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 text-xs text-brand-blue/80">
              <PhoneCall className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-brand-blue">Consultation Category</p>
                <p className="text-brand-blue/60 mt-0.5">{formData.visaType} Guidance Session</p>
              </div>
            </div>
          </div>

          <button
            onClick={resetForm}
            className="text-xs uppercase tracking-wider font-bold text-brand-gold hover:text-brand-gold/80 underline hover:no-underline transition-colors cursor-pointer"
          >
            Submit another enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-center sm:text-left mb-2">
            <h3 className="text-xl font-bold text-brand-blue tracking-wider uppercase font-display">FREE CONSULTATION</h3>
            <p className="text-brand-blue/60 text-xs mt-1">Get expert, tailored advice for your visa pathways.</p>
          </div>

          {/* Full Name */}
          <div>
            <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Full Name *</label>
            <input
              type="text"
              required
              placeholder="Your Complete Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all text-brand-blue"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Email Address *</label>
            <input
              type="email"
              required
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all text-brand-blue"
            />
          </div>

          {/* Phone with Country Code */}
          <div>
            <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Phone Number *</label>
            <div className="flex gap-2">
              <select
                value={formData.phoneCode}
                onChange={(e) => setFormData({ ...formData, phoneCode: e.target.value })}
                className="w-32 px-2.5 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold text-brand-blue"
              >
                {countriesWithCodes.map((item) => (
                  <option key={item.code} value={item.code} className="bg-white text-brand-blue">
                    {item.code} ({item.code === '+977' ? 'NP' : item.code === '+1' ? 'US/CA' : item.code.replace('+', '')})
                  </option>
                ))}
              </select>
              <input
                type="tel"
                required
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="flex-1 px-4 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all text-brand-blue"
              />
            </div>
          </div>

          {/* Select Visa Type */}
          <div>
            <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Desired Visa Type *</label>
            <select
              required
              value={formData.visaType}
              onChange={(e) => setFormData({ ...formData, visaType: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold text-brand-blue appearance-none bg-no-repeat bg-[right_16px_center]"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23002244\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")' }}
            >
              <option value="" className="bg-white text-brand-blue">-- Select Visa Type --</option>
              <option value="Study Visa" className="bg-white text-brand-blue">Study Visa (Student Visa)</option>
              <option value="Work Visa" className="bg-white text-brand-blue">Work Visa (Skilled Permit)</option>
              <option value="Travel Visa" className="bg-white text-brand-blue">Travel / Tourist / Visitor Visa</option>
              <option value="Family Visit Visa" className="bg-white text-brand-blue">Family Visit / Reunion Visa</option>
              <option value="Permanent Residency" className="bg-white text-brand-blue">Permanent Residency (PR Pathways)</option>
              <option value="General Visa Assistance" className="bg-white text-brand-blue">General Documentation Assistance</option>
            </select>
          </div>

          {/* Your Message */}
          <div>
            <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Your Message</label>
            <textarea
              rows={3}
              placeholder="Tell us about your background, desired country, and questions..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all text-brand-blue resize-none animate-in fade-in-50 duration-300"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold font-bold py-3.5 px-6 rounded text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01] active:scale-[0.99] disabled:bg-brand-blue/50 border border-brand-gold/15"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Processing...
              </span>
            ) : (
              <>
                <span>SUBMIT ENQUIRY</span>
                <Send className="w-4 h-4 text-white" />
              </>
            )}
          </button>

          {/* Safe with us note */}
          <div className="flex items-center justify-center gap-1.5 text-[10px] text-brand-blue/50 text-center mt-2 font-medium">
            <Lock className="w-3.5 h-3.5 text-brand-gold" />
            <span>Your information is safe with us. We respect your privacy.</span>
          </div>
        </form>
      )}
    </div>
  );
}
