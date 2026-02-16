// src/components/WeekView.tsx
import React from 'react';
import { addDays, startOfWeek, format } from 'date-fns';
import { DayColumn } from './DayColumn';
import { useStore } from '../store';
import type { DayOfWeek } from '../types';

interface WeekViewProps {
  currentDate: Date;
}

export const WeekView: React.FC<WeekViewProps> = ({ currentDate }) => {
  const start = startOfWeek(currentDate, { weekStartsOn: 1 }); // Monday start
  const days = Array.from({ length: 7 }).map((_, i) => addDays(start, i));

  // We need to fetch data for all 7 days
  // Note: For performance, retrieving 7 days individually from store inside loop is "okay" for this scale, 
  // but strictly speaking, we should bulk select. For "Low Effort", individual useStore in DayColumn is fine.
  
  return (
    <div className="flex h-full min-w-250"> {/* min-w ensures it doesn't squish too much */}
      {days.map((day) => (
        <div key={day.toISOString()} className="flex-1 flex flex-col border-r border-slate-700 min-w-35">
          {/* Column Header */}
          <div className="text-center py-2 border-b border-slate-700 bg-slate-800/50 sticky top-0 z-10">
            <div className="text-xs text-slate-500 uppercase">{format(day, 'EEE')}</div>
            <div className="text-sm font-bold text-slate-300">{format(day, 'd')}</div>
          </div>
          
          {/* The Grid */}
          <div className="flex-1 relative">
             <DayColumnWrapper day={day} />
          </div>
        </div>
      ))}
    </div>
  );
};

// Wrapper to isolate store selection for performance
const DayColumnWrapper = ({ day }: { day: Date }) => {
    const grid = useStore((state) => {
        const dateKey = format(day, 'yyyy-MM-dd');
        const dow = day.getDay() as DayOfWeek;
        // Logic: if editMode is template, return template. If override, return override ?? template
        return state.editMode === 'template' 
            ? state.templates[dow] 
            : (state.overrides[dateKey] || state.templates[dow]);
    });
    
    return <DayColumn date={day} grid={grid} />;
}