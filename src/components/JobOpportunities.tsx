import React, { useState } from 'react';
import { JOB_VACANCIES } from '../data/visaData';
import { JobVacancy } from '../types';
import { Search, Briefcase, FileText, Check, Upload, X, ShieldCheck, HelpCircle, ArrowRight, DollarSign, Award } from 'lucide-react';

export default function JobOpportunities() {
  const [showJobBoard, setShowJobBoard] = useState(false);
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);

  // CV Upload States
  const [showCVModal, setShowCVModal] = useState(false);
  const [cvFile, setCVFile] = useState<File | null>(null);
  const [cvUploading, setCvUploading] = useState(false);
  const [cvSuccess, setCvSuccess] = useState(false);
  const [applicantInfo, setApplicantInfo] = useState({ name: '', email: '', sector: '' });
  const [dragActive, setDragActive] = useState(false);

  // Filtering Job vacancies
  const sectors = ['All', 'Healthcare', 'IT & Software', 'Engineering', 'Hospitality', 'Education', 'Trade & Construction'];

  const filteredJobs = JOB_VACANCIES.filter((job) => {
    const matchesSector = selectedSector === 'All' || job.sector === selectedSector;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setCVFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCVFile(e.target.files[0]);
    }
  };

  const handleCVSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvFile || !applicantInfo.name || !applicantInfo.email) {
      alert('Please fill out your details and upload a file.');
      return;
    }

    setCvUploading(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Data = reader.result as string;

      fetch('/api/send-cv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: applicantInfo.name,
          email: applicantInfo.email,
          sector: applicantInfo.sector,
          cvFile: {
            name: cvFile.name,
            type: cvFile.type,
            data: base64Data
          }
        })
      })
        .then(async (res) => {
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.error || 'Failed to submit CV.');
          }
          return data;
        })
        .then(() => {
          setCvUploading(false);
          setCvSuccess(true);
        })
        .catch((err) => {
          setCvUploading(false);
          alert(err.message || 'Something went wrong. Please try again.');
        });
    };

    reader.onerror = () => {
      setCvUploading(false);
      alert('Failed to read resume file. Please select another file.');
    };

    reader.readAsDataURL(cvFile);
  };

  const handleApplyToJob = (job: JobVacancy) => {
    setApplicantInfo({ ...applicantInfo, sector: job.sector });
    setSelectedJob(null);
    setCVFile(null);
    setCvSuccess(false);
    setShowCVModal(true);
  };

  return (
    <section className="w-full bg-white text-brand-blue overflow-hidden border-t border-brand-blue/10" id="jobs">
      {/* Visual Banner Area */}
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Text */}
          <div className="space-y-6 text-center lg:text-left">
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.25em] block">
              EXPLORE GLOBAL CAREER OPPORTUNITIES
            </span>
            <h2 className="text-3xl sm:text-5.5xl font-light tracking-tighter text-brand-blue leading-[1.1]">
              Find the Right Job <br />
              <span className="italic font-serif text-brand-gold font-normal">In your dream country.</span>
            </h2>
            <p className="text-brand-blue/70 text-xs sm:text-sm max-w-lg mx-auto lg:mx-0 font-normal leading-relaxed">
              We connect talented global skilled workers with fully authorized visa-sponsoring employers in Canada, Australia, the UK, Europe, and the Middle East. Secure your future.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => {
                  setShowJobBoard(true);
                  setTimeout(() => {
                    document.getElementById('interactive-job-board')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="w-full sm:w-auto bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold border border-brand-gold/15 font-bold px-8 py-3.5 rounded-lg text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer active:scale-95"
              >
                BROWSE JOBS
              </button>

              <button
                onClick={() => {
                  setCVFile(null);
                  setCvSuccess(false);
                  setApplicantInfo({ name: '', email: '', sector: '' });
                  setShowCVModal(true);
                }}
                className="w-full sm:w-auto bg-white hover:bg-brand-blue-light text-brand-blue font-bold px-8 py-3.5 rounded-lg text-xs border border-brand-blue/15 hover:border-brand-gold transition-all cursor-pointer active:scale-95 uppercase tracking-widest"
              >
                UPLOAD YOUR CV
              </button>
            </div>
          </div>

          {/* Right Visual Image from Mockup */}
          <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-brand-gold/5 rounded-full blur-3xl"></div>
            {/* Elegant Graphic showcasing different industries and global workers */}
            <div className="relative bg-brand-blue border border-brand-gold/20 rounded p-6 max-w-md w-full shadow-2xl">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-white/50 border-b border-white/10 pb-3">
                  <span className="font-bold uppercase tracking-wider text-brand-gold text-[10px]">🔥 In-Demand Sectors</span>
                  <span className="text-[10px] text-white/80">5,000+ Active Roles</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: 'Healthcare & Nursing', desc: 'Sponsorship in UK & Ireland', emoji: '🩺', badge: 'Fast Track' },
                    { label: 'Software & IT Engineers', desc: 'LMIA / Blue Card streams', emoji: '💻', badge: 'High Salary' },
                    { label: 'Construction & Tech Trades', desc: 'Settle in Poland, Romania, Canada', emoji: '🏗️', badge: 'Easy Entry' },
                    { label: 'Hospitality Management', desc: 'High Tax-Free salaries in UAE/KSA', emoji: '🏨', badge: 'Hot' }
                  ].map((sec) => (
                    <div key={sec.label} className="bg-brand-blue-dark/50 hover:bg-brand-blue-dark p-3 rounded border border-white/10 flex justify-between items-center transition-all">
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{sec.emoji}</span>
                        <div>
                          <p className="text-xs font-bold text-white">{sec.label}</p>
                          <p className="text-[10px] text-white/60 mt-0.5">{sec.desc}</p>
                        </div>
                      </div>
                      <span className="text-[8px] font-bold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/20 uppercase tracking-widest shrink-0">
                        {sec.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Job Board Expanded Segment */}
      {showJobBoard && (
        <div className="w-full bg-brand-blue-light/30 py-20 border-t border-brand-blue/10" id="interactive-job-board">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
              <div>
                <h3 className="text-xl font-bold text-brand-blue tracking-wider uppercase font-display">Active Sponsoring Positions</h3>
                <p className="text-xs text-brand-blue/60 mt-1">Direct matching and full immigration sponsorship with certified corporate hiring partners.</p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  placeholder="Search by title, country..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-brand-blue/15 rounded-lg px-4 py-3 pl-10 text-xs focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold text-brand-blue placeholder-brand-blue/40"
                />
                <Search className="w-4 h-4 text-brand-blue/40 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Sector Filters */}
            <div className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-brand-blue/10">
              {sectors.map((sec) => (
                <button
                  key={sec}
                  onClick={() => setSelectedSector(sec)}
                  className={`text-[10px] px-4 py-2.5 rounded font-bold tracking-wider transition-all cursor-pointer border ${
                    selectedSector === sec
                      ? 'bg-brand-gold text-white border-brand-gold'
                      : 'bg-white text-brand-blue/80 hover:bg-brand-blue-light hover:text-brand-blue border-brand-blue/10'
                  }`}
                >
                  {sec.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Jobs Grid */}
            {filteredJobs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-white border border-brand-blue/10 hover:border-brand-gold/30 rounded p-6 transition-all flex flex-col justify-between shadow-md"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-4">
                        <div>
                          <span className="text-[9px] font-bold text-brand-gold tracking-wider bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/20 uppercase">
                            {job.sector}
                          </span>
                          <h4 className="text-sm font-bold text-brand-blue mt-2.5 leading-tight">{job.title}</h4>
                          <p className="text-xs text-brand-blue/50 mt-0.5">{job.company}</p>
                        </div>
                        <img
                          src={`https://flagcdn.com/w40/${job.countryCode}.png`}
                          alt={job.country}
                          referrerPolicy="no-referrer"
                          className="w-6 h-4 object-cover rounded shadow-xs"
                        />
                      </div>

                      <p className="text-xs text-brand-blue/70 line-clamp-3 leading-relaxed mb-4">
                        {job.description}
                      </p>

                      <div className="flex items-center gap-1.5 text-xs text-brand-blue/80 font-semibold mb-4">
                        <DollarSign className="w-4 h-4 text-brand-gold" />
                        <span>{job.salaryRange}</span>
                      </div>
                    </div>

                    <div className="border-t border-brand-blue/10 pt-4 mt-2">
                      <div className="text-[10px] text-brand-blue/60 mb-4">
                        <span className="font-semibold text-brand-blue/80">Visa Support:</span> {job.visaSupportType}
                      </div>
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="w-full bg-brand-blue-light hover:bg-brand-blue border border-brand-blue/10 hover:border-brand-blue text-brand-blue hover:text-white text-[10px] font-bold py-3 rounded transition-all cursor-pointer uppercase tracking-widest"
                      >
                        VIEW DETAILS
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-brand-blue/50 text-xs">
                No active postings found for your search filters. Try another sector or search query.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Detailed Job Information Modal */}
      {selectedJob && (
        <div className="fixed inset-0 bg-brand-blue-dark/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-brand-blue/10 text-brand-blue rounded shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-brand-blue/10 p-5 flex justify-between items-center z-10">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-brand-gold" />
                <div>
                  <h3 className="text-md font-bold text-brand-blue tracking-tight">{selectedJob.title}</h3>
                  <p className="text-xs text-brand-blue/50">{selectedJob.company} - {selectedJob.country}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-1.5 hover:bg-brand-blue-light rounded-lg text-brand-blue/50 hover:text-brand-blue cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs text-brand-blue/80 font-normal">
              <div>
                <span className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">About The Role</span>
                <p className="mt-1.5 text-brand-blue/80 leading-relaxed">{selectedJob.description}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Financial & Remuneration</span>
                <p className="mt-1.5 text-xs font-bold text-brand-blue">{selectedJob.salaryRange}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-brand-blue/50 uppercase tracking-wider">Candidate Requirements</span>
                <ul className="mt-2 space-y-2 text-xs">
                  {selectedJob.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-brand-gold shrink-0 mt-0.5">•</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-brand-blue-light p-4 rounded border border-brand-blue/10">
                <span className="text-[10px] font-bold text-brand-gold uppercase tracking-wider">Visa & Immigration Package</span>
                <p className="mt-1 text-xs text-brand-blue/60 leading-relaxed font-semibold">{selectedJob.visaSupportType}</p>
              </div>
            </div>

            <div className="p-5 bg-brand-blue-light border-t border-brand-blue/10 flex justify-end gap-3">
              <button
                onClick={() => setSelectedJob(null)}
                className="bg-white hover:bg-brand-blue-light border border-brand-blue/10 text-brand-blue text-xs font-bold px-4 py-2.5 rounded cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => handleApplyToJob(selectedJob)}
                className="bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold text-xs font-bold px-5 py-2.5 rounded border border-brand-gold/15 cursor-pointer uppercase tracking-wider"
              >
                APPLY & UPLOAD RESUME
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CV Uploader popup modal */}
      {showCVModal && (
        <div className="fixed inset-0 bg-brand-blue-dark/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-brand-blue/10 text-brand-blue rounded shadow-2xl max-w-md w-full relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="absolute top-0 left-0 right-0 h-1 bg-brand-gold"></div>

            <div className="p-5 border-b border-brand-blue/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand-gold" />
                <h3 className="text-md font-bold text-brand-blue tracking-tight">Upload Your CV / Resume</h3>
              </div>
              <button
                onClick={() => setShowCVModal(false)}
                className="p-1.5 hover:bg-brand-blue-light rounded-lg text-brand-blue/50 hover:text-brand-blue cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cvSuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 bg-brand-gold/10 border border-brand-gold/20 text-brand-gold rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-brand-blue">Resume Matched Successfully!</h4>
                  <p className="text-xs text-brand-blue/70 mt-2 max-w-xs mx-auto">
                    Hi, <strong className="text-brand-blue">{applicantInfo.name}</strong>. We have securely saved <span className="font-mono text-brand-blue/90">{cvFile?.name}</span> and mapped your credentials to potential {applicantInfo.sector || 'global'} sponsors. Our recruitment desk will call you shortly.
                  </p>
                </div>
                <button
                  onClick={() => setShowCVModal(false)}
                  className="bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold font-bold py-2.5 px-6 rounded text-xs transition-colors cursor-pointer"
                >
                  OK, Great!
                </button>
              </div>
            ) : (
              <form onSubmit={handleCVSubmit} className="p-6 space-y-5">
                <div>
                  <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={applicantInfo.name}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, name: e.target.value })}
                    className="w-full bg-white border border-brand-blue/15 rounded-lg px-4 py-3 text-xs text-brand-blue focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-brand-blue/60 mb-1.5 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="email@example.com"
                    value={applicantInfo.email}
                    onChange={(e) => setApplicantInfo({ ...applicantInfo, email: e.target.value })}
                    className="w-full bg-white border border-brand-blue/15 rounded-lg px-4 py-3 text-xs text-brand-blue focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold"
                  />
                </div>

                {/* Drag and Drop Container */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                    dragActive ? 'border-brand-gold bg-brand-gold/5' : 'border-brand-blue/15 hover:border-brand-blue/25 bg-brand-blue-light/20'
                  }`}
                >
                  <input
                    type="file"
                    id="cv-file-input"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label htmlFor="cv-file-input" className="cursor-pointer space-y-3 block">
                    <div className="w-10 h-10 bg-brand-blue-light border border-brand-blue/10 rounded flex items-center justify-center mx-auto">
                      <Upload className="w-5 h-5 text-brand-gold" />
                    </div>
                    <div className="text-xs">
                      {cvFile ? (
                        <p className="text-brand-blue font-bold truncate">Selected: {cvFile.name}</p>
                      ) : (
                        <p className="text-brand-blue/70">
                          <span className="text-brand-gold font-bold">Click to upload</span> or drag and drop your resume file here
                        </p>
                      )}
                      <p className="text-[10px] text-brand-blue/40 mt-1.5">PDF, DOC, DOCX up to 10MB file size</p>
                    </div>
                  </label>
                </div>

                {/* Action buttons */}
                <button
                  type="submit"
                  disabled={cvUploading}
                  className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white hover:text-brand-gold font-bold py-3.5 px-6 rounded-lg text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {cvUploading ? (
                    <span className="flex items-center gap-1.5">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Matching candidate credentials...
                    </span>
                  ) : (
                    <>
                      <span>SUBMIT RESUME</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
