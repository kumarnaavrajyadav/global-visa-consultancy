export interface VisaService {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  benefits: string[];
  requirements: string[];
  processingTime: string;
}

export interface Country {
  name: string;
  code: string; // ISO 2-letter code for flags (e.g., "ca" for Canada)
  region: string;
  popularity: number;
  visaTypesOffered: string[];
  processingTime: string;
  successRate: string;
  description: string;
  detailedRequirements: {
    study?: string[];
    work?: string[];
    travel?: string[];
  };
  costOfLiving: string;
  averageSalary: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  company: string;
  country: string;
  countryCode: string;
  salaryRange: string;
  description: string;
  requirements: string[];
  sector: 'Healthcare' | 'IT & Software' | 'Engineering' | 'Hospitality' | 'Education' | 'Trade & Construction';
  visaSupportType: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  visaType: string;
  countryOfMigration: string;
  countryCode: string;
  avatarUrl: string;
  rating: number;
}
