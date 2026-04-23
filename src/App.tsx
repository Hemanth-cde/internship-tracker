import React, { useEffect, useState } from 'react';
import { InternshipService } from './services/api';
import { Application, Resume, Stats, UserProfile, AppNotification } from './types';
import { Dashboard } from './components/Dashboard';
import { ApplicationList } from './components/ApplicationList';
import { UserSettings } from './components/UserSettings';
import { Toaster, toast } from 'sonner';
import { LayoutDashboard, List, FileText, Settings, LogOut, Plus, Briefcase, Bell, Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications' | 'resumes' | 'settings'>('dashboard');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [applications, setApplications] = useState<Application[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    designation: '',
    email: ''
  });
  const [stats, setStats] = useState<Stats>({
    total: 0,
    offers: 0,
    rejected: 0,
    interviewing: 0,
    applied: 0,
    oa: 0
  });
  const [loading, setLoading] = useState(true);
  const [isResumeUploadOpen, setIsResumeUploadOpen] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const fetchData = async () => {
    try {
      const [apps, res, st, profile, notifs] = await Promise.all([
        InternshipService.getApplications(),
        InternshipService.getResumes(),
        InternshipService.getStats(),
        InternshipService.getProfile(),
        InternshipService.getNotifications()
      ]);
      setApplications(apps);
      setResumes(res);
      setStats(st);
      setUserProfile(profile);
      setNotifications(notifs);
    } catch (error) {
      toast.error('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStatClick = (status: string) => {
    setStatusFilter(status);
    setActiveTab('applications');
  };

  const handleAddApplication = async (app: Omit<Application, 'id'>) => {
    try {
      await InternshipService.createApplication(app);
      toast.success('Application added successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to add application');
    }
  };

  const handleUpdateApplication = async (id: string, app: Partial<Application>) => {
    try {
      await InternshipService.updateApplication(id, app);
      toast.success('Application updated');
      fetchData();
    } catch (error) {
      toast.error('Failed to update application');
    }
  };

  const handleDeleteApplication = async (id: string) => {
    try {
      await InternshipService.deleteApplication(id);
      toast.success('Application deleted');
      fetchData();
    } catch (error) {
      toast.error('Failed to delete application');
    }
  };

  const handleUploadResume = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResumeName) {
      toast.error('Please provide a resume name');
      return;
    }
    try {
      await InternshipService.createResume({
        name: newResumeName,
        url: '#' // In a real app, this would be the uploaded file URL
      });
      toast.success('Resume uploaded successfully');
      setIsResumeUploadOpen(false);
      setNewResumeName('');
      setSelectedFile(null);
      fetchData();
    } catch (error) {
      toast.error('Failed to upload resume');
    }
  };

  const handleUpdateProfile = async (profile: Partial<UserProfile>) => {
    try {
      const updated = await InternshipService.updateProfile(profile);
      setUserProfile(updated);
      toast.success('Profile updated');
    } catch (error) {
      toast.error('Failed to update profile');
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background font-sans text-slate-900">
      <Toaster position="top-right" />
      
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-100 flex flex-col shadow-sm z-20">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <Briefcase className="text-white h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">InternTrack</h1>
          </div>
          
          <nav className="space-y-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                activeTab === 'dashboard' 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              <LayoutDashboard size={20} />
              Dashboard
            </button>
            <button
              onClick={() => {
                setActiveTab('applications');
                setStatusFilter('all');
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                activeTab === 'applications' 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              <List size={20} />
              Applications
            </button>
            <button
              onClick={() => setActiveTab('resumes')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                activeTab === 'resumes' 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
              }`}
            >
              <FileText size={20} />
              Resumes
            </button>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-50">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-sm">
              {userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{userProfile.name}</p>
              <p className="text-xs text-slate-500 truncate">{userProfile.designation}</p>
            </div>
            <LogOut className="h-4 w-4 text-slate-400 cursor-pointer hover:text-red-500 transition-colors" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-10 z-10">
          <div className="flex flex-col">
            <h2 className="text-2xl font-black tracking-tight text-slate-900">
              {activeTab === 'dashboard' && 'Overview'}
              {activeTab === 'applications' && 'My Applications'}
              {activeTab === 'resumes' && 'Resume Management'}
              {activeTab === 'settings' && 'Account Settings'}
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-0.5">
              {activeTab === 'dashboard' && 'Track your internship journey and success rate'}
              {activeTab === 'applications' && 'Manage and monitor your active job applications'}
              {activeTab === 'resumes' && 'Organize and tailor your resumes for different roles'}
              {activeTab === 'settings' && 'Update your profile and personal information'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div 
                className="relative cursor-pointer group"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className={`h-5 w-5 transition-colors ${showNotifications ? 'text-primary' : 'text-slate-400 hover:text-primary'}`} />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                    {notifications.length}
                  </span>
                )}
              </div>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-50"
                  >
                    <div className="p-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                      <h3 className="font-bold text-slate-800">Notifications</h3>
                      <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-1 rounded-full uppercase tracking-wider">
                        {notifications.length} New
                      </span>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notif) => (
                          <div key={notif.id} className="p-5 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer group">
                            <div className="flex gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <AlertCircle size={16} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-slate-800 mb-0.5 group-hover:text-primary transition-colors">{notif.title}</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{notif.message}</p>
                                <p className="text-[10px] text-slate-400 mt-2 font-medium">
                                  {new Date(notif.date).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-10 text-center">
                          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mx-auto mb-3">
                            <Bell size={24} />
                          </div>
                          <p className="text-sm text-slate-500 font-medium">All caught up!</p>
                        </div>
                      )}
                    </div>
                    {notifications.length > 0 && (
                      <div className="p-4 bg-slate-50/50 text-center">
                        <button 
                          onClick={() => setNotifications([])}
                          className="text-xs font-bold text-primary hover:underline"
                        >
                          Clear all notifications
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Settings 
              className={`h-5 w-5 cursor-pointer transition-colors ${activeTab === 'settings' ? 'text-primary' : 'text-slate-400 hover:text-primary'}`} 
              onClick={() => setActiveTab('settings')}
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
            {activeTab === 'dashboard' && (
              <Dashboard 
                stats={stats} 
                onStatClick={handleStatClick}
              />
            )}
            {activeTab === 'applications' && (
              <ApplicationList 
                applications={applications} 
                resumes={resumes}
                onAdd={handleAddApplication}
                onUpdate={handleUpdateApplication}
                onDelete={handleDeleteApplication}
                statusFilter={statusFilter}
                onFilterChange={setStatusFilter}
              />
            )}
            {activeTab === 'resumes' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumes.map(resume => (
                  <div key={resume.id} className="group bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 mb-4 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <FileText size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{resume.name}</h3>
                    <p className="text-slate-500 text-sm mb-6">Last updated: 2 days ago</p>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-semibold transition-all">View</button>
                      <button className="flex-1 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-semibold shadow-sm shadow-primary/20 transition-all">Edit</button>
                    </div>
                  </div>
                ))}
                
                <Dialog open={isResumeUploadOpen} onOpenChange={setIsResumeUploadOpen}>
                  <DialogTrigger render={<Button variant="ghost" className="border-2 border-dashed border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary hover:bg-white transition-all group h-auto w-full" />}>
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center mb-3 group-hover:border-primary transition-colors">
                      <Plus size={24} />
                    </div>
                    <span className="font-bold">Upload New Resume</span>
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl border-none shadow-2xl p-8 max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-black text-slate-800">Upload Resume</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleUploadResume} className="space-y-6 mt-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Resume Name</label>
                        <Input 
                          required 
                          className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all"
                          value={newResumeName} 
                          onChange={e => setNewResumeName(e.target.value)}
                          placeholder="e.g. Software Engineer 2026"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">File (PDF/DOCX)</label>
                        <div className="relative">
                          <input 
                            type="file" 
                            accept=".pdf,.docx"
                            className="hidden"
                            id="resume-file"
                            onChange={e => setSelectedFile(e.target.files?.[0] || null)}
                          />
                          <label 
                            htmlFor="resume-file"
                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-50 transition-all group"
                          >
                            <Upload className="h-8 w-8 text-slate-300 group-hover:text-primary mb-2" />
                            <span className="text-sm text-slate-500 font-medium">
                              {selectedFile ? selectedFile.name : 'Click to select file'}
                            </span>
                          </label>
                        </div>
                      </div>
                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 font-bold shadow-lg shadow-primary/20 mt-4">Upload Resume</Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>
            )}
            {activeTab === 'settings' && (
              <UserSettings 
                profile={userProfile} 
                onUpdate={handleUpdateProfile} 
              />
            )}
          </motion.div>
        </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
