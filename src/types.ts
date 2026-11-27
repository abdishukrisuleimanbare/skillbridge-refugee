export type VerificationLevel =
  | 'Self-declared'
  | 'Evidence submitted'
  | 'Skills-tested'
  | 'Partner-verified';

export const VERIFICATION_ORDER: VerificationLevel[] = [
  'Self-declared',
  'Evidence submitted',
  'Skills-tested',
  'Partner-verified',
];

export interface Profile {
  name: string;
  country: string;
  languages: string;
  profession: string;
  yearsExperience: string;
}

export interface Qualification {
  id: string;
  degree: string;
  institution: string;
  year: string;
  documentsMissing: boolean;
  verification: VerificationLevel;
}

export interface EvidenceItem {
  id: string;
  name: string;
  kind: 'Portfolio' | 'Reference' | 'Work sample';
}

export interface TestResult {
  category: string;
  score: number;
  total: number;
}

export interface Passport {
  profile: Profile;
  qualifications: Qualification[];
  evidence: EvidenceItem[];
  results: TestResult[];
  bestScore: number;
  verification: VerificationLevel;
  completed: boolean;
}

export interface Opportunity {
  id: string;
  title: string;
  partner: string;
  type: 'Returnship' | 'Fellowship' | 'Mentorship';
  skill: string;
  location: string;
  duration: string;
  description: string;
  minVerification: VerificationLevel;
  minScore: number;
}

export interface Candidate {
  id: string;
  name: string;
  profession: string;
  skill: string;
  country: string;
  years: number;
  verification: VerificationLevel;
  score: number;
  languages: string;
}

export const EMPTY_PASSPORT: Passport = {
  profile: {
    name: '',
    country: '',
    languages: '',
    profession: '',
    yearsExperience: '',
  },
  qualifications: [],
  evidence: [],
  results: [],
  bestScore: 0,
  verification: 'Self-declared',
  completed: false,
};
