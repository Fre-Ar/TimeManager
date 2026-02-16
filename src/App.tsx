import { useState } from 'react';
import { Palette } from './components/Palette';
import { DayColumn } from './components/DayColumn';
import { useStore } from './store';
import { format, getDay } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { DayOfWeek } from './types';
import { WeekView } from './components/WeekView';

function App() {
  const [view, setView] = useState<'day' | 'week'>('day');
  const [currentDate, setCurrentDate] = useState(new Date());

  const editMode = useStore(state => state.editMode);
  const setEditMode = useStore(state => state.setEditMode);

  const grid = useStore((state) => {
    const dateKey = format(currentDate, 'yyyy-MM-dd');
    const dayOfWeek = getDay(currentDate) as DayOfWeek;
    // Return the override if it exists, otherwise the template
    return state.overrides[dateKey] || state.templates[dayOfWeek];
  });

  const getChange = () => {
    if (view === 'day') {
      return 1;
    }
    return 7;
  }

  const handlePrev = () => {
    const prev = new Date(currentDate);
    prev.setDate(prev.getDate() - getChange());
    setCurrentDate(prev);
  }

  const handleNext = () => {
    const next = new Date(currentDate);
    next.setDate(next.getDate() + getChange());
    setCurrentDate(next);
  }

  const handleViewToggle = () => {
    if (view === 'day') {
      setView("week");
      return;
    }
    setView("day");
  };

  const handleEditToggle = () => {
    if (editMode === 'template') {
      setEditMode('schedule');
      return;
    }
    setEditMode('template');
  };

  return (
    <div className="flex h-screen bg-grey text-white">
      <Palette />

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="min-h-16 border-b border-lead flex items-center justify-between px-6 bg-black">
          
          {/* Date Nav */}
          <div className="flex items-center space-x-4">
             <button onClick={handlePrev} className="p-2 hover:bg-lead rounded-xl text-silver hover:text-white">
                <ChevronLeft size={20} />
             </button>
             <h1 className="text-xl font-semibold tracking-tight text-white w-64">
               {format(currentDate, 'EEEE, MMMM do')}
             </h1>
             <button onClick={handleNext} className="p-2 hover:bg-lead rounded-xl text-silver hover:text-white">
                <ChevronRight size={20} />
             </button>
          </div>
          
          {/* Switches */}
          <div className="flex space-x-2">
            <button onClick={handleEditToggle} className={"px-3 py-1 rounded hover:bg-lead text-white"}>
              {editMode === 'template' ? 'Repeating' : 'This Week'}
            </button>
            <button onClick={handleViewToggle} className={"px-3 py-1 rounded hover:bg-lead text-white"}>
              {view === 'day' ? 'Day' : 'Week'}
            </button>
          </div>
        </header>

        <div className="overflow-y-auto flex flex-row">
          {/* Time Gutter (Only show in Day View or modify to stick in Week View) */}
          <div className="w-16 flex flex-col text-right pr-4 pt-[-10px]">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="min-h-20 text-xs font-mono text-silver">
                    {i.toString().padStart(2, '0')}:00
                </div>
              ))}
          </div>

          <div className="min-h-480 flex-1 border-l border-r border-slate-700 bg-slate-800/20 shadow-inner">
            {view === 'day' ? (
                <DayColumn date={currentDate} grid={grid} />
            ) : (
                <WeekView currentDate={currentDate} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;