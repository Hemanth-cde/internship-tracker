import React, { useState } from 'react';
import { Application, ApplicationStatus, Resume } from '../types';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Plus, MoreVertical, Trash2, Edit2, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Timeline } from './Timeline';
import { cn } from '@/lib/utils';

interface ApplicationListProps {
  applications: Application[];
  resumes: Resume[];
  onAdd: (app: Omit<Application, 'id'>) => void;
  onUpdate: (id: string, app: Partial<Application>) => void;
  onDelete: (id: string) => void;
  statusFilter?: string;
  onFilterChange?: (status: string) => void;
}

const statusColors: Record<ApplicationStatus, string> = {
  'Applied': 'bg-blue-100 text-blue-700',
  'Online Assessment': 'bg-yellow-100 text-yellow-700',
  'Interview': 'bg-purple-100 text-purple-700',
  'Rejected': 'bg-red-100 text-red-700',
  'Offer': 'bg-green-100 text-green-700',
};

export const ApplicationList: React.FC<ApplicationListProps> = ({ 
  applications, 
  resumes,
  onAdd, 
  onUpdate, 
  onDelete,
  statusFilter = 'all',
  onFilterChange
}) => {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  
  const toggleRow = (id: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  const filteredApplications = applications.filter(app => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    const matchesSearch = 
      app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const [newApp, setNewApp] = useState<Omit<Application, 'id'>>({
    company: '',
    role: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Applied',
    notes: '',
    resumeId: resumes[0]?.id || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(newApp);
    setIsAddOpen(false);
    setNewApp({
      company: '',
      role: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Applied',
      notes: '',
      resumeId: resumes[0]?.id || ''
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search company or role..." 
              className="pl-11 bg-white border-none shadow-sm rounded-2xl h-12 focus:ring-2 focus:ring-primary/20 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={onFilterChange}>
            <SelectTrigger className="w-full sm:w-[200px] bg-white border-none shadow-sm rounded-2xl h-12 focus:ring-2 focus:ring-primary/20 transition-all">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-none shadow-xl">
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="Applied">Applied</SelectItem>
              <SelectItem value="Online Assessment">Online Assessment</SelectItem>
              <SelectItem value="Interview">Interview</SelectItem>
              <SelectItem value="Rejected">Rejected</SelectItem>
              <SelectItem value="Offer">Offer</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger render={<Button className="bg-primary hover:bg-primary/90 rounded-2xl h-12 px-6 font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95" />}>
            <Plus className="h-5 w-5 mr-2" /> Add Application
          </DialogTrigger>
          <DialogContent className="rounded-3xl border-none shadow-2xl p-8 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black text-slate-800">Add New Application</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company</label>
                <Input 
                  required 
                  className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all"
                  value={newApp.company} 
                  onChange={e => setNewApp({...newApp, company: e.target.value})}
                  placeholder="e.g. Google"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Role</label>
                <Input 
                  required 
                  className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all"
                  value={newApp.role} 
                  onChange={e => setNewApp({...newApp, role: e.target.value})}
                  placeholder="e.g. Software Engineer Intern"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Date</label>
                  <Input 
                    type="date" 
                    required 
                    className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all"
                    value={newApp.date} 
                    onChange={e => setNewApp({...newApp, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Status</label>
                  <Select 
                    value={newApp.status} 
                    onValueChange={(v: ApplicationStatus) => setNewApp({...newApp, status: v})}
                  >
                    <SelectTrigger className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-none shadow-xl">
                      <SelectItem value="Applied">Applied</SelectItem>
                      <SelectItem value="Online Assessment">Online Assessment</SelectItem>
                      <SelectItem value="Interview">Interview</SelectItem>
                      <SelectItem value="Rejected">Rejected</SelectItem>
                      <SelectItem value="Offer">Offer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Resume</label>
                <Select 
                  value={newApp.resumeId} 
                  onValueChange={(v) => setNewApp({...newApp, resumeId: v})}
                >
                  <SelectTrigger className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all">
                    <SelectValue placeholder="Select a resume" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-none shadow-xl">
                    {resumes.map(r => (
                      <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Notes</label>
                <Input 
                  className="rounded-xl bg-slate-50 border-none h-12 focus:bg-white transition-all"
                  value={newApp.notes} 
                  onChange={e => setNewApp({...newApp, notes: e.target.value})}
                  placeholder="Any insights or notes..."
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 rounded-xl h-12 font-bold shadow-lg shadow-primary/20 mt-4">Save Application</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-50 overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-none">
              <TableHead className="w-12"></TableHead>
              <TableHead className="font-bold text-slate-400 uppercase tracking-wider text-xs py-5">Company</TableHead>
              <TableHead className="font-bold text-slate-400 uppercase tracking-wider text-xs py-5">Role</TableHead>
              <TableHead className="font-bold text-slate-400 uppercase tracking-wider text-xs py-5">Date</TableHead>
              <TableHead className="font-bold text-slate-400 uppercase tracking-wider text-xs py-5">Status</TableHead>
              <TableHead className="text-right font-bold text-slate-400 uppercase tracking-wider text-xs py-5 pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((app) => (
                <React.Fragment key={app.id}>
                  <TableRow 
                    className={cn(
                      "cursor-pointer hover:bg-slate-50/30 transition-all border-slate-50",
                      expandedRows.has(app.id) && "bg-slate-50/50"
                    )}
                    onClick={() => toggleRow(app.id)}
                  >
                    <TableCell className="pl-6">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center transition-all",
                        expandedRows.has(app.id) ? "bg-primary/10 text-primary" : "text-slate-300"
                      )}>
                        {expandedRows.has(app.id) ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-bold text-slate-700 py-6">{app.company}</TableCell>
                    <TableCell className="text-slate-500 font-medium">{app.role}</TableCell>
                    <TableCell className="text-slate-400 font-medium">{app.date}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        statusColors[app.status],
                        "border-none px-3 py-1 rounded-full font-bold text-[10px] uppercase tracking-wider shadow-sm"
                      )}>
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right pr-6" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="ghost" size="icon" className="hover:bg-slate-100 rounded-xl" />}>
                          <MoreVertical className="h-4 w-4 text-slate-400" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl border-none shadow-xl p-1">
                          <DropdownMenuItem onClick={() => onDelete(app.id)} className="text-red-600 rounded-lg focus:bg-red-50 focus:text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                  {expandedRows.has(app.id) && (
                    <TableRow className="bg-slate-50/20 hover:bg-slate-50/20">
                      <TableCell colSpan={6} className="py-12 px-12">
                        <div className="max-w-4xl mx-auto">
                          <div className="flex items-center justify-between mb-10">
                            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Application Journey</h3>
                            <div className="h-px flex-1 bg-slate-100 mx-8" />
                          </div>
                          <Timeline 
                            currentStatus={app.status} 
                            onStatusChange={(newStatus) => onUpdate(app.id, { status: newStatus })}
                          />
                          {app.notes && (
                            <div className="mt-16 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                              <div className="flex items-center gap-2 mb-4">
                                <div className="w-1 h-4 bg-primary rounded-full" />
                                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider">Personal Insights</h4>
                              </div>
                              <p className="text-slate-600 leading-relaxed font-medium">{app.notes}</p>
                            </div>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="h-40 text-center">
                  <div className="flex flex-col items-center justify-center text-slate-300">
                    <Search className="h-10 w-10 mb-2 opacity-20" />
                    <p className="font-bold">No applications found matching your criteria.</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
