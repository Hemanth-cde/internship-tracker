import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stats } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Briefcase, CheckCircle2, XCircle, Clock, Send } from 'lucide-react';
import { ApplicationInsights } from './ApplicationInsights';

interface DashboardProps {
  stats: Stats;
  onStatClick?: (status: string) => void;
}

const COLORS = ['#81A6C6', '#AACDDC', '#D2C4B4', '#F3E3D0', '#2D2D2D'];

export const Dashboard: React.FC<DashboardProps> = ({ stats, onStatClick }) => {
  const chartData = [
    { name: 'Applied', value: stats.applied },
    { name: 'OA', value: stats.oa },
    { name: 'Interview', value: stats.interviewing },
    { name: 'Offer', value: stats.offers },
    { name: 'Rejected', value: stats.rejected },
  ];

  const successRate = stats.total > 0 ? ((stats.offers / stats.total) * 100).toFixed(1) : 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card 
          className="bg-white border-none shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-3xl overflow-hidden"
          onClick={() => onStatClick?.('all')}
        >
          <div className="h-1.5 bg-primary w-full opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6">
            <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider group-hover:text-primary transition-colors">Total Applications</CardTitle>
            <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-primary/10 transition-colors">
              <Briefcase className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="text-4xl font-black text-slate-900">{stats.total}</div>
            <p className="text-xs text-slate-400 mt-1 font-medium">All time applications</p>
          </CardContent>
        </Card>

        <Card 
          className="bg-white border-none shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-3xl overflow-hidden"
          onClick={() => onStatClick?.('Offer')}
        >
          <div className="h-1.5 bg-primary w-full opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6">
            <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider group-hover:text-primary transition-colors">Offers</CardTitle>
            <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-primary/10 transition-colors">
              <CheckCircle2 className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="text-4xl font-black text-primary">{stats.offers}</div>
            <p className="text-xs text-slate-400 mt-1 font-medium">Successful results</p>
          </CardContent>
        </Card>

        <Card 
          className="bg-white border-none shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group rounded-3xl overflow-hidden"
          onClick={() => onStatClick?.('Rejected')}
        >
          <div className="h-1.5 bg-slate-400 w-full opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6">
            <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider group-hover:text-slate-900 transition-colors">Rejections</CardTitle>
            <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-slate-200 transition-colors">
              <XCircle className="h-4 w-4 text-slate-400 group-hover:text-slate-900 transition-colors" />
            </div>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="text-4xl font-black text-slate-400">{stats.rejected}</div>
            <p className="text-xs text-slate-400 mt-1 font-medium">Learning opportunities</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-none shadow-sm rounded-3xl overflow-hidden">
          <div className="h-1.5 bg-primary w-full" />
          <CardHeader className="flex flex-row items-center justify-between pb-2 pt-6">
            <CardTitle className="text-sm font-bold text-slate-500 uppercase tracking-wider">Success Rate</CardTitle>
            <div className="p-2 bg-slate-50 rounded-lg">
              <Clock className="h-4 w-4 text-slate-400" />
            </div>
          </CardHeader>
          <CardContent className="pb-8">
            <div className="text-4xl font-black text-primary">{successRate}%</div>
            <p className="text-xs text-slate-400 mt-1 font-medium">Conversion ratio</p>
          </CardContent>
        </Card>
      </div>

      <ApplicationInsights stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b border-slate-50 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800">Application Funnel</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                    padding: '12px'
                  }}
                />
                <Bar dataKey="value" fill="#81A6C6" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b border-slate-50 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800">Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] pt-8">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                    padding: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
