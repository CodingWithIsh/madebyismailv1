
export type CaseStudy = {
  problem: string;
  solution: string;
  process: string[];
  impact: string;
  images?: { url: string; alt: string, hint?: string }[];
};

export type Project = {
  id: string;
  title: string;
  type: 'Website Design' | 'Branding' | 'Branding & Web Design';
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  keywords: string[];
  caseStudy: CaseStudy;
  aiHint?: string;
  externalUrl?: string; // Added for external project links
};
