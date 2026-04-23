import { Application, Resume, Stats, UserProfile, AppNotification } from '../types';

export class InternshipService {
  private static async request<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(path, options);
    if (!response.ok) throw new Error('Network response was not ok');
    return response.json();
  }

  static async getProfile(): Promise<UserProfile> {
    return this.request<UserProfile>('/api/profile');
  }

  static async updateProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    return this.request<UserProfile>('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
  }

  static async getApplications(): Promise<Application[]> {
    return this.request<Application[]>('/api/applications');
  }

  static async createApplication(app: Omit<Application, 'id'>): Promise<Application> {
    return this.request<Application>('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(app),
    });
  }

  static async updateApplication(id: string, app: Partial<Application>): Promise<Application> {
    return this.request<Application>(`/api/applications/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(app),
    });
  }

  static async deleteApplication(id: string): Promise<void> {
    await fetch(`/api/applications/${id}`, { method: 'DELETE' });
  }

  static async getResumes(): Promise<Resume[]> {
    return this.request<Resume[]>('/api/resumes');
  }

  static async createResume(resume: Omit<Resume, 'id'>): Promise<Resume> {
    return this.request<Resume>('/api/resumes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resume),
    });
  }

  static async getStats(): Promise<Stats> {
    return this.request<Stats>('/api/stats');
  }

  static async getNotifications(): Promise<AppNotification[]> {
    return this.request<AppNotification[]>('/api/notifications');
  }
}
