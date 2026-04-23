import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Stats } from '../types';
import { Lightbulb, TrendingUp, AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ApplicationInsightsProps {
  stats: Stats;
}

interface InsightItem {
  title: string;
  message: string;
  type: 'positive' | 'negative' | 'neutral' | 'warning';
  icon: React.ElementType;
}

export const ApplicationInsights: React.FC<ApplicationInsightsProps> = ({ stats }) => {
  const generateInsights = (): InsightItem[] => {
    const insights: InsightItem[] = [];
    
    if (stats.total === 0) {
      insights.push({
        title: 'Getting Started',
        message: 'Start adding your internship applications to see insights and track your progress.',
        type: 'neutral',
        icon: Info
      });
      return insights;
    }

    const interviewRate = stats.interviewing / stats.total;
    const rejectionRate = stats.rejected / stats.total;
    const offerRate = stats.offers / stats.total;

    // Positive Insights
    if (stats.offers > 0) {
      insights.push({
        title: 'Outstanding Result',
        message: `Congratulations! You have secured ${stats.offers} offer${stats.offers > 1 ? 's' : ''}. Your hard work is paying off.`,
        type: 'positive',
        icon: CheckCircle2
      });
    } else if (interviewRate > 0.25) {
      insights.push({
        title: 'High Interview Rate',
        message: 'Your resume is performing exceptionally well! Over 25% of your applications are reaching the interview stage.',
        type: 'positive',
        icon: TrendingUp
      });
    }

    // Warning/Negative Insights
    if (stats.total > 10 && interviewRate < 0.1) {
      insights.push({
        title: 'Resume Optimization',
        message: 'Your interview rate is below 10%. Consider tailoring your resume more specifically to each job description.',
        type: 'warning',
        icon: Lightbulb
      });
    }

    if (stats.total > 5 && rejectionRate > 0.6) {
      insights.push({
        title: 'High Rejection Rate',
        message: 'You are facing many rejections. Don\'t be discouraged! Try seeking feedback from recruiters to improve.',
        type: 'negative',
        icon: AlertTriangle
      });
    }

    // General Progress
    if (insights.length < 2 && stats.total > 0) {
      insights.push({
        title: 'Steady Progress',
        message: `You have applied to ${stats.total} positions. Consistency is key to finding the right internship.`,
        type: 'neutral',
        icon: TrendingUp
      });
    }

    return insights;
  };

  const insights = generateInsights();

  const typeStyles = {
    positive: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    negative: 'bg-rose-50 text-rose-700 border-rose-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    neutral: 'bg-blue-50 text-blue-700 border-blue-100',
  };

  const iconStyles = {
    positive: 'text-emerald-500',
    negative: 'text-rose-500',
    warning: 'text-amber-500',
    neutral: 'text-blue-500',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-bold text-slate-800">Application Insights</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <Card key={index} className={cn("border shadow-none rounded-2xl overflow-hidden", typeStyles[insight.type])}>
            <CardHeader className="pb-2 pt-4 px-5 flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-bold uppercase tracking-wider">{insight.title}</CardTitle>
              <insight.icon className={cn("h-5 w-5", iconStyles[insight.type])} />
            </CardHeader>
            <CardContent className="pb-4 px-5">
              <p className="text-sm font-medium opacity-90 leading-relaxed">
                {insight.message}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
