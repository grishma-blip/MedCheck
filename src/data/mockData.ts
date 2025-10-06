import { Drug, DrugInteraction, SideEffect, PillIdentifier, NewsArticle, EmergencyResource } from '../types';

export const drugs: Drug[] = [
  {
    id: '1',
    name: 'Aspirin',
    genericName: 'Acetylsalicylic Acid',
    brandNames: ['Bayer', 'Ecotrin', 'Bufferin'],
    drugClass: 'NSAID',
    description: 'Used to reduce pain, fever, or inflammation',
    dosageInfo: 'Adults: 325-650mg every 4-6 hours as needed'
  },
  {
    id: '2',
    name: 'Ibuprofen',
    genericName: 'Ibuprofen',
    brandNames: ['Advil', 'Motrin', 'Nurofen'],
    drugClass: 'NSAID',
    description: 'Nonsteroidal anti-inflammatory drug for pain relief',
    dosageInfo: 'Adults: 200-400mg every 4-6 hours'
  },
  {
    id: '3',
    name: 'Warfarin',
    genericName: 'Warfarin Sodium',
    brandNames: ['Coumadin', 'Jantoven'],
    drugClass: 'Anticoagulant',
    description: 'Blood thinner to prevent blood clots',
    dosageInfo: 'Individualized based on INR monitoring'
  },
  {
    id: '4',
    name: 'Lisinopril',
    genericName: 'Lisinopril',
    brandNames: ['Prinivil', 'Zestril'],
    drugClass: 'ACE Inhibitor',
    description: 'Used to treat high blood pressure',
    dosageInfo: 'Adults: 10-40mg once daily'
  },
  {
    id: '5',
    name: 'Metformin',
    genericName: 'Metformin HCl',
    brandNames: ['Glucophage', 'Fortamet'],
    drugClass: 'Biguanide',
    description: 'Used to control blood sugar in type 2 diabetes',
    dosageInfo: 'Adults: 500-2000mg daily in divided doses'
  },
  {
    id: '6',
    name: 'Atorvastatin',
    genericName: 'Atorvastatin Calcium',
    brandNames: ['Lipitor'],
    drugClass: 'Statin',
    description: 'Used to lower cholesterol',
    dosageInfo: 'Adults: 10-80mg once daily'
  }
];

export const interactions: DrugInteraction[] = [
  {
    id: '1',
    drug1: 'Aspirin',
    drug2: 'Warfarin',
    severity: 'major',
    description: 'Both drugs increase bleeding risk',
    recommendation: 'Avoid combination. Use alternative pain reliever if taking warfarin.'
  },
  {
    id: '2',
    drug1: 'Ibuprofen',
    drug2: 'Aspirin',
    severity: 'moderate',
    description: 'May reduce the cardioprotective effects of aspirin',
    recommendation: 'Take ibuprofen at least 8 hours before or 30 minutes after aspirin.'
  },
  {
    id: '3',
    drug1: 'Lisinopril',
    drug2: 'Ibuprofen',
    severity: 'moderate',
    description: 'NSAIDs may reduce the effectiveness of ACE inhibitors',
    recommendation: 'Monitor blood pressure. Use acetaminophen as alternative if possible.'
  },
  {
    id: '4',
    drug1: 'Warfarin',
    drug2: 'Aspirin',
    severity: 'major',
    description: 'Significantly increases risk of bleeding',
    recommendation: 'Avoid unless specifically prescribed by doctor. Requires close monitoring.'
  }
];

export const sideEffects: SideEffect[] = [
  {
    id: '1',
    drugId: '1',
    effectName: 'Stomach upset',
    frequency: 'common',
    severity: 'mild',
    description: 'May cause nausea or stomach discomfort'
  },
  {
    id: '2',
    drugId: '1',
    effectName: 'Bleeding risk',
    frequency: 'uncommon',
    severity: 'serious',
    description: 'Increased risk of bleeding or bruising'
  },
  {
    id: '3',
    drugId: '2',
    effectName: 'Dizziness',
    frequency: 'common',
    severity: 'mild',
    description: 'May cause lightheadedness'
  },
  {
    id: '4',
    drugId: '3',
    effectName: 'Bleeding',
    frequency: 'common',
    severity: 'serious',
    description: 'Increased bleeding and bruising'
  },
  {
    id: '5',
    drugId: '5',
    effectName: 'Nausea',
    frequency: 'common',
    severity: 'mild',
    description: 'Stomach upset, especially when starting'
  },
  {
    id: '6',
    drugId: '6',
    effectName: 'Muscle pain',
    frequency: 'uncommon',
    severity: 'moderate',
    description: 'Muscle aches or weakness'
  }
];

export const pillIdentifiers: PillIdentifier[] = [
  {
    id: '1',
    drugId: '1',
    drugName: 'Aspirin 325mg',
    imprint: 'BAYER',
    color: 'White',
    shape: 'Round',
    sizeMm: 10
  },
  {
    id: '2',
    drugId: '2',
    drugName: 'Ibuprofen 200mg',
    imprint: 'I-2',
    color: 'Orange',
    shape: 'Round',
    sizeMm: 9
  },
  {
    id: '3',
    drugId: '4',
    drugName: 'Lisinopril 10mg',
    imprint: 'LUPIN 10',
    color: 'Pink',
    shape: 'Round',
    sizeMm: 8
  },
  {
    id: '4',
    drugId: '5',
    drugName: 'Metformin 500mg',
    imprint: '500',
    color: 'White',
    shape: 'Oval',
    sizeMm: 15
  },
  {
    id: '5',
    drugId: '6',
    drugName: 'Atorvastatin 20mg',
    imprint: 'PD 156',
    color: 'White',
    shape: 'Elliptical',
    sizeMm: 12
  }
];

export const newsArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'FDA Approves New Treatment for Type 2 Diabetes',
    content: 'The FDA has approved a new once-weekly injectable medication for type 2 diabetes that shows promising results in clinical trials...',
    category: 'New Drug',
    source: 'FDA',
    publishedAt: '2025-09-28'
  },
  {
    id: '2',
    title: 'Safety Alert: Blood Pressure Medication Recall',
    content: 'The FDA has issued a recall for certain lots of valsartan due to the detection of a potential carcinogen impurity...',
    category: 'FDA Alert',
    source: 'FDA',
    publishedAt: '2025-09-25'
  },
  {
    id: '3',
    title: 'New Guidelines for Antibiotic Use Released',
    content: 'Health organizations have released updated guidelines for appropriate antibiotic prescribing to combat antibiotic resistance...',
    category: 'General',
    source: 'CDC',
    publishedAt: '2025-09-20'
  },
  {
    id: '4',
    title: 'Breakthrough in Migraine Prevention Approved',
    content: 'A new class of medications for migraine prevention has been approved, offering hope for millions of chronic migraine sufferers...',
    category: 'New Drug',
    source: 'FDA',
    publishedAt: '2025-09-15'
  }
];

export const emergencyResources: EmergencyResource[] = [
  {
    id: '1',
    title: 'National Emergency Number',
    description: 'For all life-threatening emergencies (Police, Fire, Ambulance)',
    phoneNumber: '112',
    category: 'Emergency',
    priority: 1
  },
  {
    id: '2',
    title: 'National Health Helpline',
    description: 'For medical information and advice',
    phoneNumber: '1800-180-1104',
    category: 'Health Info',
    priority: 2
  },
  {
    id: '3',
    title: 'National Poison Information Centre',
    description: 'For poison emergencies and medication overdose (AIIMS)',
    phoneNumber: '1800-116-117',
    category: 'Poison Control',
    priority: 1
  },
  {
    id: '4',
    title: 'KIRAN Mental Health Helpline',
    description: '24/7 confidential mental health support',
    phoneNumber: '1800-599-0019',
    category: 'Mental Health',
    priority: 2
  },
  {
    id: '5',
    title: 'Centralised Accident & Trauma Services (CATS)',
    description: 'Ambulance services in Delhi NCR',
    phoneNumber: '102',
    category: 'Ambulance',
    priority: 1
  }
];
