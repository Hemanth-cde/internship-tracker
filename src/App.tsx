import React, { useEffect, useState } from 'react';
import { InternshipService } from './services/api';
import { Application, Resume, Stats } from './types';
import { Dashboard } from './components/Dashboard';
import { ApplicationList } from './components/ApplicationList';
import { Toaster, toast } from 'sonner';
import { LayoutDashboard, List, FileText, Settings, LogOut, Plus, Briefcase, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'applications' | 'resumes'>('dashboard');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [applications, setApplications] = useState<Application[]>([]);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    offers: 0,
    rejected: 0,
    interviewing: 0,
    applied: 0,
    oa: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [apps, res, st] = await Promise.all([
        InternshipService.getApplications(),
        InternshipService.getResumes(),
        InternshipService.getStats()
      ]);
      setApplications(apps);
      setResumes(res);
      setStats(st);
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
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
              HR
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">Hemanth R</p>
              <p className="text-xs text-slate-500 truncate">Student</p>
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
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-0.5">
              {activeTab === 'dashboard' && 'Track your internship journey and success rate'}
              {activeTab === 'applications' && 'Manage and monitor your active job applications'}
              {activeTab === 'resumes' && 'Organize and tailor your resumes for different roles'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="h-5 w-5 text-slate-400 cursor-pointer hover:text-primary transition-colors" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <Settings className="h-5 w-5 text-slate-400 cursor-pointer hover:text-primary transition-colors" />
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
                  <div key={resume.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all">
                    <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center text-primary mb-4">
                      <FileText size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{resume.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">Last updated: 2 days ago</p>
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium transition-all">View</button>
                      <button className="flex-1 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-medium transition-all">Edit</button>
                    </div>
                  </div>
                ))}
                <button className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-primary hover:text-primary transition-all group">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-200 flex items-center justify-center mb-2 group-hover:border-primary">
                    <Plus size={24} />
                  </div>
                  <span className="font-medium">Upload New Resume</span>
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
