export type UserRole = 'employer' | 'worker';

export interface UserProfile {
  uid: string;
  username: string;
  displayName?: string;
  role: UserRole;
  bio?: string;
  location?: string;
  createdAt: any;
}

export interface Job {
  id: string;
  employerId: string;
  employerName: string;
  title: string;
  description: string;
  category: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Freelance';
  createdAt: any;
  status: 'open' | 'closed';
}

export interface Application {
  id: string;
  jobId: string;
  workerId: string;
  workerName: string;
  employerId: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  message: string;
  createdAt: any;
}

export const ETHIOPIAN_CITIES = [
  'Addis Ababa',
  'Dire Dawa',
  'Mekelle',
  'Gondar',
  'Bahir Dar',
  'Adama',
  'Hawassa',
  'Jimma',
  'Bishoftu',
  'Dessie',
  'Shashemene',
  'Jijiga',
  'Arba Minch',
  'Hosaena',
  'Sodo',
];

export const JOB_CATEGORIES = [
  'Technology',
  'Healthcare',
  'Education',
  'Construction',
  'Agriculture',
  'Finance',
  'Hospitality',
  'Manufacturing',
  'Retail',
  'Transportation',
  'Other',
];
