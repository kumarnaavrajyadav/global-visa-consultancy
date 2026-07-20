import { VisaService, Country, JobVacancy, Testimonial } from '../types';

export const SERVICES: VisaService[] = [
  {
    id: 'study',
    title: 'Study Visa',
    shortDescription: 'We help you get admission in top universities and achieve your study goals.',
    longDescription: 'Unlock premium academic pathways in world-renowned global universities. We offer end-to-end guidance from selecting the right course and university to preparing application materials, drafting Statement of Purpose (SOP), securing scholarships, and preparing for visa interviews.',
    iconName: 'GraduationCap',
    benefits: [
      'Admission to accredited universities',
      'Part-time work permissions during studies',
      'Post-study work visa support (up to 3-5 years)',
      'Scholarship guidance & application assistance'
    ],
    requirements: [
      'Proof of enrollment/Offer Letter from a recognized institution (DLI/COE)',
      'Valid passport and identity documentation',
      'Proof of sufficient funds to cover tuition and living expenses',
      'Language proficiency test scores (IELTS/TOEFL/PTE)',
      'Academic transcripts and certificates'
    ],
    processingTime: '4 - 8 Weeks'
  },
  {
    id: 'work',
    title: 'Work Visa',
    shortDescription: 'Explore global career opportunities. We help you work in your dream country.',
    longDescription: 'Advance your career globally with professional work permits, skilled worker migration streams, and employer-sponsored visa arrangements. We partner with international recruitment channels to connect you with prospective opportunities.',
    iconName: 'Briefcase',
    benefits: [
      'Authorized legal working rights abroad',
      'Pathways to permanent residency (PR)',
      'Ability to sponsor eligible family dependents',
      'Competitive global wages & health insurance access'
    ],
    requirements: [
      'Valid job offer or contract from an approved employer',
      'Labor Market assessment certificate (LMIA/COS/etc.) if required',
      'Proof of professional work experience and relevant credentials',
      'Medical clearance and clean police background records',
      'English/local language competency verification'
    ],
    processingTime: '8 - 12 Weeks'
  },
  {
    id: 'travel',
    title: 'Travel Visa',
    shortDescription: 'Tourist, Visitor, Business Visa - We make your travel easy and safe.',
    longDescription: 'Explore the world, attend business meetups, or visit relatives without visa stress. We specialize in fast-track visa applications for major global tourist destinations with meticulous documentation support.',
    iconName: 'Plane',
    benefits: [
      'Single or multiple entry options',
      'Up to 10-year validity on select tourist streams',
      'Quick preparation and checklist assistance',
      'High-success rate strategy for interview-based visas'
    ],
    requirements: [
      'Confirmed flight itineraries and hotel bookings',
      'Detailed day-to-day tour program / cover letter',
      'Strong proof of ties to your home country (employment/assets)',
      'Recent bank statements demonstrating self-sufficiency',
      'Letter of invitation if visiting family/friends or for business'
    ],
    processingTime: '2 - 4 Weeks'
  },
  {
    id: 'family',
    title: 'Family Visit Visa',
    shortDescription: 'Bring your loved ones closer. Family visit visa made hassle-free.',
    longDescription: 'Reunite with your spouse, children, parents, or siblings living abroad. We specialize in family reunion sponsorship streams, dependent visa additions, and parent super visas with excellent support.',
    iconName: 'Users',
    benefits: [
      'Reunite with close family relations',
      'Sponsor kids or spouse concurrently or subsequently',
      'Extended stay provisions (e.g., Parent Super Visa options)',
      'Eligible dependent study/work permissions'
    ],
    requirements: [
      'Proof of relation (Birth certificates, marriage certificates)',
      'Host invitation letter and status proof (PR/Citizen card)',
      'Host financial capability verification (Tax files, income statements)',
      'Travel insurance coverage matching regulatory requirements'
    ],
    processingTime: '6 - 10 Weeks'
  },
  {
    id: 'immigration',
    title: 'Immigration Services',
    shortDescription: 'Permanent Residency, Skilled Migration & other immigration solutions.',
    longDescription: 'Settle down permanently with your family in advanced economies. We support points-based immigration systems (Express Entry, General Skilled Migration, Provincial Nominations) and investment-based pathways.',
    iconName: 'Globe',
    benefits: [
      'Secure Permanent Resident (PR) status',
      'Comprehensive citizenship rights and legal security',
      'Universal healthcare and free high school education for kids',
      'Freedom to work, live, and study anywhere in the country'
    ],
    requirements: [
      'Expression of Interest (EOI) in the official immigration pool',
      'Credentials evaluation (ECA/WES evaluation reports)',
      'High score in official language exams (CLB 7-9 minimum)',
      'Meet the minimum qualifying score under skilled points calculation'
    ],
    processingTime: '6 - 12 Months'
  },
  {
    id: 'assistance',
    title: 'Visa Assistance',
    shortDescription: 'Documentation, Filing & complete support under one roof.',
    longDescription: 'Ensure zero-error applications. Even a tiny mistake can lead to a visa rejection. Our legal experts double-check every line of your visa questionnaire, write professional SOPs, and arrange mock visa drills.',
    iconName: 'FileCheck',
    benefits: [
      'Double legal review of all forms and documents',
      'Expert drafting of high-impact Statement of Purpose (SOP)',
      'Live mock visa interview practice with seasoned counselors',
      'Urgent premium track check and submission assistance'
    ],
    requirements: [
      'Your drafted immigration or visa form files',
      'Academic, financial, and personal records for review',
      'Previous visa rejection details if any (for appeal case files)'
    ],
    processingTime: '1 - 2 Weeks'
  }
];

export const COUNTRIES: Country[] = [
  {
    name: 'Canada',
    code: 'ca',
    region: 'North America',
    popularity: 5,
    visaTypesOffered: ['Study Permit', 'Express Entry PR', 'Visitor Visa', 'LMIA Work Permit'],
    processingTime: '4 - 12 Weeks',
    successRate: '97%',
    description: 'Widely recognized for high standards of education, dynamic tech opportunities, and highly welcoming, immigrant-friendly pathways like Express Entry and Provincial Nominee Programs.',
    detailedRequirements: {
      study: ['DLI Letter of Acceptance', 'GIC account certificate of $20,635 CAD', 'IELTS 6.0 bands (each) minimum', 'SOP'],
      work: ['Approved LMIA from Service Canada', 'Valid job offer contract', 'Sufficient professional experience', 'Biometrics verification'],
      travel: ['Proof of assets in home country', 'Bank statements showing $10,000+ CAD', 'Detailed travel itinerary']
    },
    costOfLiving: 'Medium - High ($1,200 - $1,800 CAD/month)',
    averageSalary: '$55,000 - $85,000 CAD/year'
  },
  {
    name: 'Australia',
    code: 'au',
    region: 'Oceania',
    popularity: 5,
    visaTypesOffered: ['Subclass 500 (Study)', 'Subclass 189/190 (PR)', 'TSS 482 Work Visa', 'Visitor Visa'],
    processingTime: '3 - 8 Weeks',
    successRate: '96%',
    description: 'Boasting sandy beaches, high salaries, and amazing weather, Australia remains one of the top choices for global skilled workers and international students through points-based subclass tracks.',
    detailedRequirements: {
      study: ['Confirmation of Enrolment (CoE)', 'OSHC Health Cover', 'GTE Statement (Genuine Temporary Entrant)', 'IELTS 6.5 bands'],
      work: ['Skills assessment by relevant authority', 'Employer nomination sponsor', 'Valid health insurance', 'Relevant work history'],
      travel: ['Proof of employment and leave authorization', 'Sufficient funds for stay', 'Return airline tickets confirmation']
    },
    costOfLiving: 'High ($1,500 - $2,200 AUD/month)',
    averageSalary: '$60,000 - $95,000 AUD/year'
  },
  {
    name: 'UK',
    code: 'gb',
    region: 'Europe',
    popularity: 5,
    visaTypesOffered: ['Student Visa (Tier 4)', 'Skilled Worker Visa', 'Youth Mobility Scheme', 'Standard Visitor'],
    processingTime: '3 - 6 Weeks',
    successRate: '98%',
    description: 'The UK offers prestigious universities (Oxford, Cambridge) and a booming tech hub. Its Skilled Worker Route allows direct employment sponsorship without strict labor market tests.',
    detailedRequirements: {
      study: ['Confirmation of Acceptance for Studies (CAS)', 'Proof of funds for course fees & living costs', 'TB test certificate', 'IELTS Academic'],
      work: ['Certificate of Sponsorship (CoS)', 'Job role in eligible occupation code', 'Minimum salary threshold compliance', 'English proficiency B1 level']
    },
    costOfLiving: 'High (£1,100 - £1,600 GBP/month)',
    averageSalary: '£35,000 - £65,000 GBP/year'
  },
  {
    name: 'USA',
    code: 'us',
    region: 'North America',
    popularity: 5,
    visaTypesOffered: ['F-1 Student Visa', 'H-1B Professional Work', 'L-1 Intracompany Transfer', 'B1/B2 Travel Visa'],
    processingTime: '2 - 12 Weeks',
    successRate: '92%',
    description: 'The global economic powerhouse. Opportunities in Silicon Valley, Wall Street, and top-tier Ivy League universities draw talent globally, despite rigorous quota systems.',
    detailedRequirements: {
      study: ['Form I-20 issued by SEVP certified school', 'SEVIS I-901 fee payment receipt', 'DS-160 visa form confirmation', 'In-person interview preparation'],
      work: ['USCIS approved Form I-129 petition', 'Labor Condition Application (LCA) approval', 'Bachelor\'s degree equivalent verification', 'H1B lottery selection']
    },
    costOfLiving: 'Very High ($1,800 - $3,000 USD/month)',
    averageSalary: '$75,000 - $130,000 USD/year'
  },
  {
    name: 'Germany',
    code: 'de',
    region: 'Europe',
    popularity: 4,
    visaTypesOffered: ['Student Visa (Free Tuition)', 'Opportunity Card (Chancenkarte)', 'EU Blue Card', 'Schengen Visitor'],
    processingTime: '4 - 8 Weeks',
    successRate: '95%',
    description: 'With free higher education in state universities and the brand-new Opportunity Card for job seekers, Germany is Europe\'s absolute leading industrial and technical powerhouse.',
    detailedRequirements: {
      study: ['Blocked Account of approx. €11,900', 'University Admission/Letter of Offer', 'German/English language certificate'],
      work: ['German recognized university degree or vocational qualification', 'Job contract meeting salary threshold', 'Public health insurance registration']
    },
    costOfLiving: 'Medium (€900 - €1,200 EUR/month)',
    averageSalary: '€45,000 - €75,000 EUR/year'
  },
  {
    name: 'New Zealand',
    code: 'nz',
    region: 'Oceania',
    popularity: 4,
    visaTypesOffered: ['Fee Paying Student Visa', 'Green List Work Visa', 'Accredited Employer Work', 'Visitor Visa'],
    processingTime: '4 - 10 Weeks',
    successRate: '97%',
    description: 'Famed for scenic natural beauty and friendly communities, New Zealand offers streamlined paths for "Green List" in-demand careers like engineering, healthcare, and software.',
    detailedRequirements: {
      study: ['Offer of Place from NZQA institution', 'Paid tuition fee receipt', 'Proof of funds ($20,000 NZD/year)', 'Medical x-ray clearance'],
      work: ['Job offer from an Accredited Employer', 'Meets Green List criteria or median wage requirements', 'Verification of occupational registration']
    },
    costOfLiving: 'Medium - High ($1,400 - $2,000 NZD/month)',
    averageSalary: '$50,000 - $80,000 NZD/year'
  },
  {
    name: 'UAE',
    code: 'ae',
    region: 'Middle East',
    popularity: 4,
    visaTypesOffered: ['Golden Visa (10-Year)', 'Green Visa (5-Year)', 'Employment Visa', 'Tourist Entry Permit'],
    processingTime: '1 - 2 Weeks',
    successRate: '99%',
    description: 'A global tax-free financial hub. Golden and Green Visas offer long-term independent residency for investors, outstanding professionals, and skilled graduates.',
    detailedRequirements: {
      work: ['Valid employment contract with a UAE corporate sponsor', 'Attested educational degrees', 'Medical fitness test in UAE', 'Entry permit approval'],
      travel: ['Scanned passport copy', 'Passport-size color photograph with white background', 'Return tickets and hotel booking confirmation']
    },
    costOfLiving: 'Medium - High (AED 3,000 - AED 6,000/month)',
    averageSalary: 'AED 80,000 - AED 180,000/year'
  },
  {
    name: 'Saudi Arabia',
    code: 'sa',
    region: 'Middle East',
    popularity: 3,
    visaTypesOffered: ['Employment Visa', 'Business Visa', 'e-Tourist Visa', 'Family Visit Visa'],
    processingTime: '1 - 3 Weeks',
    successRate: '99%',
    description: 'With massive economic projects like Neom and Vision 2030, Saudi Arabia is a rapidly growing destination for international engineers, developers, and corporate consultants.',
    detailedRequirements: {
      work: ['Work visa authorization code from sponsor', 'Medical report from accredited clinic', 'Attested university qualifications', 'No Objection Certificate if applicable']
    },
    costOfLiving: 'Medium (SAR 2,500 - SAR 4,500/month)',
    averageSalary: 'SAR 60,000 - SAR 140,000/year'
  },
  {
    name: 'Poland',
    code: 'pl',
    region: 'Europe',
    popularity: 3,
    visaTypesOffered: ['National D Visa (Study)', 'National D Visa (Work Permit)', 'Schengen Business Visa'],
    processingTime: '4 - 8 Weeks',
    successRate: '94%',
    description: 'Located in the heart of Europe, Poland offers affordable living costs, robust industrial growth, and simple entry into the borderless Schengen travel zone.',
    detailedRequirements: {
      work: ['Official Work Permit (Zezwolenie) from Polish Voivodeship', 'Job contract', 'Travel medical insurance coverage €30,000 minimum']
    },
    costOfLiving: 'Low - Medium (3,000 PLN - 4,500 PLN/month)',
    averageSalary: '50,000 PLN - 90,000 PLN/year'
  },
  {
    name: 'Malta',
    code: 'mt',
    region: 'Europe',
    popularity: 3,
    visaTypesOffered: ['Single Work Permit', 'Schengen Student Visa', 'Nomad Residence Permit'],
    processingTime: '4 - 12 Weeks',
    successRate: '93%',
    description: 'A beautiful Mediterranean island state where English is an official language. Malta has popular pathways in tourism, gaming, and maritime sectors with Schengen privileges.',
    detailedRequirements: {
      work: ['Identity Malta approval approval', 'Job contract meeting minimum salary', 'Local accommodation rental contract', 'Health cover']
    },
    costOfLiving: 'Medium (€1,000 - €1,400 EUR/month)',
    averageSalary: '€18,000 - €30,000 EUR/year'
  },
  {
    name: 'Romania',
    code: 'ro',
    region: 'Europe',
    popularity: 3,
    visaTypesOffered: ['Long-Stay Study Visa', 'Long-Stay Work Visa', 'Schengen Travel Visa'],
    processingTime: '3 - 8 Weeks',
    successRate: '94%',
    description: 'An increasingly popular European destination offering rapid job openings in construction, culinary industries, logistics, and IT with streamlined legal processes.',
    detailedRequirements: {
      work: ['Work authorization letter issued by Romanian Inspectorate for Immigration', 'Police clearance certificate', 'Sufficient income proof']
    },
    costOfLiving: 'Low (RON 2,000 - RON 3,500/month)',
    averageSalary: 'RON 40,000 - RON 75,000/year'
  },
  {
    name: 'Croatia',
    code: 'hr',
    region: 'Europe',
    popularity: 3,
    visaTypesOffered: ['Work Permit (Dozvola)', 'Student Visa', 'Digital Nomad Visa', 'Schengen Travel'],
    processingTime: '3 - 8 Weeks',
    successRate: '95%',
    description: 'Croatia offers beautiful coastline and full Schengen membership. Its digital nomad stream is highly popular, along with seasonal employment in tourism and construction.',
    detailedRequirements: {
      work: ['Positive labor market test or test exemption approval', 'Employment agreement', 'Accomodation details', 'Criminal background check']
    },
    costOfLiving: 'Low - Medium (€800 - €1,100 EUR/month)',
    averageSalary: '€12,000 - €22,000 EUR/year'
  }
];

export const JOB_VACANCIES: JobVacancy[] = [
  {
    id: 'job-1',
    title: 'Senior Software Engineer (Full Stack)',
    company: 'Nexus Tech Solutions',
    country: 'Canada',
    countryCode: 'ca',
    salaryRange: '$110,000 - $135,000 CAD',
    description: 'Looking for an experienced React/Node.js engineer to lead developer initiatives. Company provides full LMIA sponsorship support for skilled foreign candidates.',
    requirements: ['5+ years experience in Node.js, React, TypeScript', 'Bachelor\'s degree in Computer Science or equivalent', 'Excellent written/spoken English (IELTS CLB 8+)'],
    sector: 'IT & Software',
    visaSupportType: 'Full LMIA Sponsorship & Visa Costs Reimbursed'
  },
  {
    id: 'job-2',
    title: 'Registered Nurse (ICU/Critical Care)',
    company: 'St. George Health Network',
    country: 'United Kingdom',
    countryCode: 'gb',
    salaryRange: '£36,000 - £44,000 GBP',
    description: 'Urgent hiring for nursing staff. Full NHS Skilled Worker Visa sponsorship including Health and Care Worker Visa fast-track processing (priority routes).',
    requirements: ['Valid nursing degree & active registration with NMC (UK)', 'Pass in OET or IELTS Academic for nursing registrations', 'Min 1.5 years active clinical experience'],
    sector: 'Healthcare',
    visaSupportType: 'NHS Health & Care Visa Sponsorship (No health surcharge fee)'
  },
  {
    id: 'job-3',
    title: 'Civil Project Engineer',
    company: 'Apex Infrastructure Group',
    country: 'Australia',
    countryCode: 'au',
    salaryRange: '$85,000 - $110,000 AUD',
    description: 'Supervise complex commercial construction sites and coordinate with subcontractors. Suitable for subclass 482 visa nomination or direct stream.',
    requirements: ['Degree in Civil Engineering or Structural Engineering', 'Membership with Engineers Australia (or eligibility)', 'Familiarity with AutoCAD, Revit, and project schedules'],
    sector: 'Engineering',
    visaSupportType: 'TSS Subclass 482 Nomination / Visa Sponsor'
  },
  {
    id: 'job-4',
    title: 'Hospitality & Guest Services Manager',
    company: 'Grand Al-Khobar Resort & Spa',
    country: 'Saudi Arabia',
    countryCode: 'sa',
    salaryRange: 'SAR 120,000 - SAR 160,000 (Tax-free)',
    description: 'Direct high-end customer relations and operations. Tax-free salary, premium accommodation, health coverage, and annual flight tickets provided.',
    requirements: ['Diploma or Degree in Hotel Management/Hospitality', 'Fluent in English; conversational Arabic is a huge plus', '3+ years supervisory experience in a 4 or 5-star hotel'],
    sector: 'Hospitality',
    visaSupportType: 'Employment Visa, Accommodation & Flights Provided'
  },
  {
    id: 'job-5',
    title: 'Structural Construction Foreman',
    company: 'Vistula Build Group',
    country: 'Poland',
    countryCode: 'pl',
    salaryRange: '5,500 - 7,000 PLN / month',
    description: 'Coordinate onsite masonry, framing, and concrete workers. We assist with Voivodeship work permit letter for immediate National D-type visa filing.',
    requirements: ['Vocational certificate or high school with construction background', '5+ years experience in structural construction works', 'Able to read engineering blueprints'],
    sector: 'Trade & Construction',
    visaSupportType: 'Official Voivodeship Work Permit Provided (Schengen Area)'
  },
  {
    id: 'job-6',
    title: 'Lead Math & Science Educator',
    company: 'Global Academy Munich',
    country: 'Germany',
    countryCode: 'de',
    salaryRange: '€50,000 - €62,000 EUR',
    description: 'Teach secondary students. We facilitate direct placement and EU Blue Card processing for qualified educators with internationally recognized credentials.',
    requirements: ['Teaching license & relevant university degree in Mathematics or Science', 'C1 English proficiency; conversational German (B1) preferred', 'Clean criminal record check'],
    sector: 'Education',
    visaSupportType: 'EU Blue Card Assistance & Housing Assistance'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote: 'Global Visa Consultancy made my Canada study visa process so smooth. Highly professional and very supportive team! From selecting colleges to mock visa interviews, they were flawless.',
    author: 'Priya Sharma',
    visaType: 'Study Visa',
    countryOfMigration: 'Canada',
    countryCode: 'ca',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: 'test-2',
    quote: 'I got my Australia work visa within a short time. Thanks to the expert guidance and perfect documentation support. The LMIA / skilled subclass mapping was spot on.',
    author: 'Rahul Verma',
    visaType: 'Work Visa',
    countryOfMigration: 'Australia',
    countryCode: 'au',
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  },
  {
    id: 'test-3',
    quote: 'Very genuine and reliable services. I received my UK visitor visa without any hassle. They cross-checked my savings history and draft letters carefully to secure the visa.',
    author: 'Anjali Mehta',
    visaType: 'Visitor Visa',
    countryOfMigration: 'UK',
    countryCode: 'gb',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5
  }
];

export const STATS = [
  { value: '10+', label: 'Years of Experience' },
  { value: '25,000+', label: 'Happy Clients' },
  { value: '50+', label: 'Countries Served' },
  { value: '98%', label: 'Visa Success Rate' },
  { value: '5,000+', label: 'Job Opportunities' }
];
