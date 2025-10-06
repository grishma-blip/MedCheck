export interface Drug {
  id: string;
  name: string;
  genericName: string;
  brandNames: string[];
  drugClass: string;
  description: string;
  dosageInfo: string;
}

export interface DrugInteraction {
  id: string;
  drug1: string;
  drug2: string;
  severity: 'major' | 'moderate' | 'minor';
  description: string;
  recommendation: string;
}

export interface SideEffect {
  id: string;
  drugId: string;
  effectName: string;
  frequency: 'common' | 'uncommon' | 'rare';
  severity: string;
  description: string;
}

export interface PillIdentifier {
  id: string;
  drugId: string;
  drugName: string;
  imprint: string;
  color: string;
  shape: string;
  sizeMm: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  content: string;
  category: 'FDA Alert' | 'New Drug' | 'General';
  source: string;
  publishedAt: string;
}

export interface EmergencyResource {
  id: string;
  title: string;
  description: string;
  phoneNumber: string;
  category: string;
  priority: number;
}
