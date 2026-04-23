import React from 'react';
import { ApplicationStatus } from '../types';
import { Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimelineProps {
  currentStatus: ApplicationStatus;
  onStatusChange?: (status: ApplicationStatus) => void;
  className?: string;
}

const STAGES: ApplicationStatus[] = [
  'Applied',
  'Online Assessment',
  'Interview',
  'Offer'
];

export const Timeline: React.FC<TimelineProps> = ({ currentStatus, onStatusChange, className }) => {
  const isRejected = currentStatus === 'Rejected';
  const displayStages = isRejected ? ['Applied', 'Online Assessment', 'Interview', 'Rejected'] : STAGES;
  
  const getCurrentIndex = () => {
    if (isRejected) return 3;
    return STAGES.indexOf(currentStatus);
  };

  const currentIndex = getCurrentIndex();

  const handleStageClick = (stage: string) => {
    if (onStatusChange) {
      onStatusChange(stage as ApplicationStatus);
    }
  };

  return (
    <div className={cn("flex items-center w-full py-4", className)}>
      {displayStages.map((stage, index) => {
        const isCompleted = index < currentIndex || (currentStatus === 'Offer' && index === 3);
        const isCurrent = index === currentIndex && currentStatus !== 'Offer';
        const isLast = index === displayStages.length - 1;

        return (
          <React.Fragment key={stage}>
            <div className="flex flex-col items-center relative flex-1">
              {/* Icon Circle */}
              <button 
                onClick={() => handleStageClick(stage)}
                disabled={!onStatusChange}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10",
                  onStatusChange ? "cursor-pointer hover:scale-110" : "cursor-default",
                  isCompleted ? "bg-primary border-primary text-white" : 
                  isCurrent ? "border-primary text-primary bg-white ring-4 ring-primary/10" : 
                  "border-slate-200 text-slate-300 bg-white"
                )}
              >
                {isCompleted ? (
                  <Check size={20} strokeWidth={3} />
                ) : (
                  <span className="text-sm font-bold">{index + 1}</span>
                )}
              </button>
              
              {/* Label */}
              <span className={cn(
                "absolute -bottom-8 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors duration-300",
                isCurrent || isCompleted ? "text-slate-900" : "text-slate-400"
              )}>
                {stage}
              </span>

              {/* Connector Line */}
              {!isLast && (
                <div className="absolute left-[50%] top-[20px] w-full h-[2px] bg-slate-100 -z-0">
                  <div 
                    className={cn(
                      "h-full bg-primary transition-all duration-500",
                      isCompleted ? "w-full" : "w-0"
                    )} 
                  />
                </div>
              )}
            </div>
          </React.Fragment>
        );
      })}
      
      {/* Special Toggle for Rejected if not already rejected */}
      {!isRejected && currentStatus !== 'Offer' && onStatusChange && (
        <div className="ml-4 pl-4 border-l border-slate-200">
          <button
            onClick={() => onStatusChange('Rejected')}
            className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-red-500 border border-red-200 rounded-full hover:bg-red-50 transition-colors"
          >
            Mark Rejected
          </button>
        </div>
      )}
      
      {/* Toggle back from Rejected */}
      {isRejected && onStatusChange && (
        <div className="ml-4 pl-4 border-l border-slate-200">
          <button
            onClick={() => onStatusChange('Interview')}
            className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-500 border border-blue-200 rounded-full hover:bg-blue-50 transition-colors"
          >
            Undo Rejection
          </button>
        </div>
      )}
    </div>
  );
};
