import React, { useState } from 'react';
import { X, ArrowRight, ArrowLeft, Trophy, CheckCircle, ChevronRight, ShieldAlert, Award, FileSpreadsheet } from 'lucide-react';
import { countryCodes, getFlagEmoji } from '../data/countryCodes';

interface EligibilityWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function EligibilityWizard({ isOpen, onClose }: EligibilityWizardProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [wizardData, setWizardData] = useState({
    age: '',
    qualification: '',
    country: '',
    stream: '',
    languageScore: '',
    experience: ''
  });

  const [evaluation, setEvaluation] = useState<any | null>(null);
  const [applicantInfo, setApplicantInfo] = useState({ name: '', email: '', phoneCode: '+977', phoneCountryIso: 'NP', phone: '' });
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [submittingReport, setSubmittingReport] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCalculateResult = () => {
    // Generate simulated but logical scorecard
    let points = 0;

    // Age Points
    if (wizardData.age === '18-25' || wizardData.age === '26-35') points += 30;
    else if (wizardData.age === '36-45') points += 20;
    else points += 10;

    // Qualification Points
    if (wizardData.qualification === "Master's" || wizardData.qualification === 'PhD') points += 25;
    else if (wizardData.qualification === "Bachelor's Degree") points += 20;
    else if (wizardData.qualification === 'Diploma') points += 15;
    else points += 10;

    // Experience Points
    if (wizardData.experience === '5+ years') points += 25;
    else if (wizardData.experience === '3-5 years') points += 20;
    else if (wizardData.experience === '1-2 years') points += 15;

    // Language Points
    if (wizardData.languageScore === 'Excellent (IELTS 7.5+ / CLB 9)') points += 25;
    else if (wizardData.languageScore === 'Good (IELTS 6.5-7.0 / CLB 7-8)') points += 20;
    else if (wizardData.languageScore === 'Basic (IELTS 5.5-6.0 / CLB 5-6)') points += 10;

    let rating: 'HIGH' | 'MEDIUM' | 'ACTION' = 'MEDIUM';
    let description = '';
    let recommendations: string[] = [];

    if (points >= 80) {
      rating = 'HIGH';
      description = `Excellent profile for ${wizardData.country}! You meet all major eligibility thresholds under standard points calculation.`;
      recommendations = [
        'Immediate profile registration recommended to leverage favorable pool rounds.',
        'SOP/Cover letter preparation should focus on skilled occupation mapping.',
        'Arrange certified copies of all educational transcripts for prompt ECA filing.'
      ];
    } else if (points >= 55) {
      rating = 'MEDIUM';
      description = `Favorable profile with strong potential. Slight adjustments can boost your score further.`;
      recommendations = [
        'Target a higher IELTS/PTE bands score to earn maximum points.',
        'Explore provincial nominations (PNP) or state sponsorships for an extra boost.',
        'A formal job offer would guarantee immediate selection in the next visa round.'
      ];
    } else {
      rating = 'ACTION';
      description = `Your profile requires specific structuring and enhancement to bypass standard rejection limits.`;
      recommendations = [
        'Explore alternative destinations with streamlined entry standards (e.g., Poland, UAE).',
        'Enroll in a higher-tier academic stream first to claim study-to-work points.',
        'Book an in-person advisory audit with a senior consultant to map custom appeal streams.'
      ];
    }

    setEvaluation({
      points,
      rating,
      description,
      recommendations
    });
    setStep(6);
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantInfo.name || !applicantInfo.email || !applicantInfo.phone) {
      alert('Please fill out all contact fields.');
      return;
    }

    setSubmittingReport(true);
    fetch('/api/send-assessment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        applicantInfo,
        wizardData,
        evaluation
      })
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to submit report.');
        }
        return data;
      })
      .then(() => {
        setSubmittingReport(false);
        setReportSubmitted(true);
      })
      .catch((err) => {
        setSubmittingReport(false);
        alert(err.message || 'Something went wrong. Please try again.');
      });
  };

  const resetWizard = () => {
    setStep(1);
    setWizardData({
      age: '',
      qualification: '',
      country: '',
      stream: '',
      languageScore: '',
      experience: ''
    });
    setEvaluation(null);
    setApplicantInfo({ name: '', email: '', phoneCode: '+977', phoneCountryIso: 'NP', phone: '' });
    setReportSubmitted(false);
  };

  return (
    <div className="fixed inset-0 bg-brand-blue/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200 border border-brand-blue/15 flex flex-col">
        {/* Top bar */}
        <div className="sticky top-0 bg-white border-b border-brand-blue/10 p-5 flex justify-between items-center z-10">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-brand-gold" />
            <h3 className="font-bold text-brand-blue text-xs uppercase tracking-wider">Visa Eligibility Calculator</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-brand-blue-light/50 rounded-lg text-brand-blue/60 hover:text-brand-blue transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress indicator */}
        {step <= totalSteps && (
          <div className="w-full bg-brand-blue-light h-1">
            <div
              className="bg-brand-gold h-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>
        )}

        {/* Questionnaire step layout */}
        <div className="p-6 md:p-8 flex-1">
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">Step 1 of {totalSteps}</span>
                <h4 className="text-base font-light text-brand-blue mt-3.5 tracking-tight">What is your age bracket?</h4>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {['Under 18', '18-25 years', '26-35 years', '36-45 years', '46 years or older'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => { setWizardData({ ...wizardData, age: val }); handleNext(); }}
                    className={`w-full text-left px-5 py-3.5 rounded border text-xs transition-all cursor-pointer ${
                      wizardData.age === val
                        ? 'border-brand-gold bg-brand-gold/10 text-brand-gold font-bold'
                        : 'border-brand-blue/10 bg-white hover:bg-brand-blue-light/50 text-brand-blue/80 font-normal'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">Step 2 of {totalSteps}</span>
                <h4 className="text-base font-light text-brand-blue mt-3.5 tracking-tight">Highest academic qualification?</h4>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {['High School Diploma', 'Vocational / Advanced Diploma', 'Bachelor\'s Degree', 'Master\'s Degree', 'PhD / Doctoral'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => { setWizardData({ ...wizardData, qualification: val }); handleNext(); }}
                    className={`w-full text-left px-5 py-3.5 rounded border text-xs transition-all cursor-pointer ${
                      wizardData.qualification === val
                        ? 'border-brand-gold bg-brand-gold/10 text-brand-gold font-bold'
                        : 'border-brand-blue/10 bg-white hover:bg-brand-blue-light/50 text-brand-blue/80 font-normal'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">Step 3 of {totalSteps}</span>
                <h4 className="text-base font-light text-brand-blue mt-3.5 tracking-tight">Where do you want to immigrate?</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['Canada', 'Australia', 'United Kingdom', 'United States', 'Germany', 'New Zealand', 'Middle East (UAE/KSA)', 'Schengen Europe'].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => { setWizardData({ ...wizardData, country: val }); handleNext(); }}
                    className={`w-full text-center px-4 py-3.5 rounded border text-xs transition-all cursor-pointer ${
                      wizardData.country === val
                        ? 'border-brand-gold bg-brand-gold/10 text-brand-gold font-bold'
                        : 'border-brand-blue/10 bg-white hover:bg-brand-blue-light/50 text-brand-blue/80 font-normal'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">Step 4 of {totalSteps}</span>
                <h4 className="text-base font-light text-brand-blue mt-3.5 tracking-tight">What stream fits your goals?</h4>
              </div>
              <div className="grid grid-cols-1 gap-2.5">
                {[
                  { id: 'Study', title: '🎓 Higher Education (Study Visa)', desc: 'Obtain diplomas or bachelor/masters degrees abroad' },
                  { id: 'Work', title: '💼 Employer Sponsor (Work Visa)', desc: 'Employer nominated work visas and tech licenses' },
                  { id: 'PR', title: '🌍 Points-based Permanent Residency (PR)', desc: 'Skilled migration, Express Entry, or state nominations' },
                  { id: 'Visit', title: '✈️ Tourism / Visit / Business Visa', desc: 'Schengen / Visitor visa for tourism & trade events' }
                ].map((val) => (
                  <button
                    key={val.id}
                    type="button"
                    onClick={() => { setWizardData({ ...wizardData, stream: val.id }); handleNext(); }}
                    className={`w-full text-left p-4 rounded border transition-all flex flex-col gap-1 cursor-pointer ${
                      wizardData.stream === val.id
                        ? 'border-brand-gold bg-brand-gold/10'
                        : 'border-brand-blue/10 bg-white hover:bg-brand-blue-light/50'
                    }`}
                  >
                    <span className="text-xs font-bold text-brand-blue">{val.title}</span>
                    <span className="text-[10px] text-brand-blue/60 font-normal leading-tight">{val.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div>
                <span className="text-[9px] font-bold text-brand-gold uppercase tracking-widest bg-brand-gold/10 border border-brand-gold/20 px-2.5 py-1 rounded">Step 5 of {totalSteps}</span>
                <h4 className="text-base font-light text-brand-blue mt-3.5 tracking-tight">Work Experience & Language Skills?</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[9px] font-bold text-brand-blue/60 uppercase tracking-wider mb-2">English Proficiency (IELTS/PTE equivalent)</label>
                  <select
                    value={wizardData.languageScore}
                    onChange={(e) => setWizardData({ ...wizardData, languageScore: e.target.value })}
                    className="w-full bg-white border border-brand-blue/15 rounded px-4 py-3 text-xs text-brand-blue focus:outline-none focus:border-brand-gold"
                  >
                    <option value="" className="bg-white text-brand-blue">-- Select Language Score --</option>
                    <option value="Excellent (IELTS 7.5+ / CLB 9)" className="bg-white text-brand-blue">Excellent (IELTS 7.5+ / CLB 9)</option>
                    <option value="Good (IELTS 6.5-7.0 / CLB 7-8)" className="bg-white text-brand-blue">Good (IELTS 6.5-7.0 / CLB 7-8)</option>
                    <option value="Basic (IELTS 5.5-6.0 / CLB 5-6)" className="bg-white text-brand-blue">Basic (IELTS 5.5-6.0 / CLB 5-6)</option>
                    <option value="None Taken Yet" className="bg-white text-brand-blue">No Official Test Taken Yet</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[9px] font-bold text-brand-blue/60 uppercase tracking-wider mb-2">Skilled Work Experience</label>
                  <select
                    value={wizardData.experience}
                    onChange={(e) => setWizardData({ ...wizardData, experience: e.target.value })}
                    className="w-full bg-white border border-brand-blue/15 rounded px-4 py-3 text-xs text-brand-blue focus:outline-none focus:border-brand-gold"
                  >
                    <option value="" className="bg-white text-brand-blue">-- Select Years of Experience --</option>
                    <option value="5+ years" className="bg-white text-brand-blue">5+ Years of experience</option>
                    <option value="3-5 years" className="bg-white text-brand-blue">3-5 Years of experience</option>
                    <option value="1-2 years" className="bg-white text-brand-blue">1-2 Years of experience</option>
                    <option value="None / Less than 1 year" className="bg-white text-brand-blue">None / Less than 1 Year</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Evaluation report card */}
          {step === 6 && evaluation && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-200">
              <div className="text-center pb-3 border-b border-brand-blue/10">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 border ${
                  evaluation.rating === 'HIGH'
                    ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                    : evaluation.rating === 'MEDIUM'
                    ? 'bg-brand-gold/10 text-brand-gold border-brand-gold/20'
                    : 'bg-red-50 text-red-500 border-red-200'
                }`}>
                  <Award className="w-8 h-8" />
                </div>
                <p className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-widest">Eligibility Assessment Results</p>
                <h4 className={`text-lg font-bold tracking-wider mt-1.5 ${
                  evaluation.rating === 'HIGH' ? 'text-emerald-600' : evaluation.rating === 'MEDIUM' ? 'text-brand-gold' : 'text-red-500'
                }`}>
                  {evaluation.rating} ELIGIBILITY ({evaluation.points}/100 pts)
                </h4>
              </div>

              <div className="space-y-4">
                <div className="bg-brand-blue-light/50 p-4 rounded border border-brand-blue/10">
                  <h5 className="text-[10px] font-bold text-brand-blue uppercase tracking-wider mb-1.5">Advisor Evaluation</h5>
                  <p className="text-xs text-brand-blue/80 leading-relaxed font-normal">{evaluation.description}</p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-[10px] font-bold text-brand-blue uppercase tracking-wider mb-2">Actionable Recommendations</h5>
                  <div className="space-y-2">
                    {evaluation.recommendations.map((rec: string, i: number) => (
                      <div key={i} className="flex items-start gap-2.5 bg-brand-blue-light/20 p-3.5 border border-brand-blue/10 rounded text-xs text-brand-blue/80">
                        <CheckCircle className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Secure submission form to lock the report */}
              <div className="pt-5 border-t border-brand-blue/10">
                {reportSubmitted ? (
                  <div className="bg-emerald-50 text-emerald-600 border border-emerald-200 p-4 rounded text-center text-xs font-semibold">
                    🎉 Report submitted successfully to our senior counseling desk. We will reach you with formal advice!
                  </div>
                ) : (
                  <form onSubmit={handleFinalSubmit} className="space-y-3.5">
                    <p className="text-[9px] font-bold text-brand-blue/50 uppercase tracking-wider text-center">Lock this report & schedule a counseling session</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={applicantInfo.name}
                        onChange={(e) => setApplicantInfo({ ...applicantInfo, name: e.target.value })}
                        className="bg-white border border-brand-blue/15 rounded px-3 py-2.5 text-xs text-brand-blue focus:outline-none focus:border-brand-gold"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Your Email"
                        value={applicantInfo.email}
                        onChange={(e) => setApplicantInfo({ ...applicantInfo, email: e.target.value })}
                        className="bg-white border border-brand-blue/15 rounded px-3 py-2.5 text-xs text-brand-blue focus:outline-none focus:border-brand-gold"
                      />
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={`${applicantInfo.phoneCode}_${applicantInfo.phoneCountryIso || 'NP'}`}
                        onChange={(e) => {
                          const [code, iso] = e.target.value.split('_');
                          setApplicantInfo({ ...applicantInfo, phoneCode: code, phoneCountryIso: iso });
                        }}
                        className="w-28 px-2 bg-white border border-brand-blue/15 rounded text-xs focus:outline-none focus:border-brand-gold text-brand-blue"
                      >
                        {countryCodes.map((item) => (
                          <option key={`${item.code}-${item.iso}`} value={`${item.code}_${item.iso}`} className="bg-white text-brand-blue">
                            {getFlagEmoji(item.iso)} {item.code} ({item.iso})
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        placeholder="Contact Number (WhatsApp)"
                        value={applicantInfo.phone}
                        onChange={(e) => setApplicantInfo({ ...applicantInfo, phone: e.target.value })}
                        className="flex-1 bg-white border border-brand-blue/15 rounded px-3 py-2.5 text-xs text-brand-blue focus:outline-none focus:border-brand-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingReport}
                      className="w-full bg-brand-blue hover:bg-brand-blue-dark disabled:bg-brand-blue/40 text-white hover:text-brand-gold font-bold py-3 rounded text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-brand-gold/15"
                    >
                      {submittingReport ? 'Saving analysis...' : 'SUBMIT REPORT TO VISA COUNSELORS'}
                      <ChevronRight className="w-4 h-4 text-white" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer controls */}
        {step <= totalSteps && (
          <div className="p-4 bg-white border-t border-brand-blue/10 flex justify-between items-center z-10">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="px-4 py-2 text-brand-blue/40 hover:text-brand-blue disabled:opacity-30 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            {step < totalSteps ? (
              <button
                onClick={handleNext}
                disabled={
                  (step === 1 && !wizardData.age) ||
                  (step === 2 && !wizardData.qualification) ||
                  (step === 3 && !wizardData.country) ||
                  (step === 4 && !wizardData.stream)
                }
                className="bg-brand-blue hover:bg-brand-blue-dark disabled:bg-brand-blue/40 disabled:text-white/40 text-white hover:text-brand-gold border border-brand-gold/15 px-5 py-2 rounded text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleCalculateResult}
                disabled={!wizardData.languageScore || !wizardData.experience}
                className="bg-brand-blue hover:bg-brand-blue-dark disabled:bg-brand-blue/40 disabled:text-white/40 text-white hover:text-brand-gold border border-brand-gold/15 px-6 py-2.5 rounded text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>CALCULATE ASSESSMENT</span>
                <CheckCircle className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
        )}

        {step === 6 && (
          <div className="p-4 bg-white border-t border-brand-blue/10 flex justify-center">
            <button
              onClick={resetWizard}
              className="text-xs font-bold text-brand-blue/50 hover:text-brand-blue underline transition-colors cursor-pointer"
            >
              Start over with new details
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
