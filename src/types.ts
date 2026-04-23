export type ApplicationStatus = 'Applied' | 'Online Assessment' | 'Interview' | 'Rejected' | 'Offer';

export interface Application {
  id: string;
  company: string;
  role: string;
  date: string;
  status: ApplicationStatus;
  notes: string;
  resumeId?: string;
}

export interface Resume {
  id: string;
  name: string;
  url: string;
}

export interface Stats {
  total: number;
  offers: number;
  rejected: number;
  interviewing: number;
  applied: number;
  oa: number;
}

export interface UserProfile {
  name: string;
  designation: string;
  email: string;
  avatar?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  applicationId?: string;
}
