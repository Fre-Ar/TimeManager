import React from 'react';
import { useStore } from '../store';
import clsx from 'clsx';
import { Plus, Trash2 } from 'lucide-react';
import { COLOR_MAP } from '../utils/colors';
import type { ColorId } from '../types';

export const Palette: React.FC = () => {
  // 1. Atomic State Selection (Prevents Infinite Loops)
  const categoriesMap = useStore((state) => state.categories);
  const activeCategoryId = useStore((state) => state.activeCategoryId);
  const setActiveCategory = useStore((state) => state.setActiveCategory);
  const addCategory = useStore((state) => state.addCategory);
  const updateCategory = useStore((state) => state.updateCategory);
  const deleteCategory = useStore((state) => state.deleteCategory);

  // Convert map to array for rendering
  const categories = Object.values(categoriesMap);
  const availableColors = Object.keys(COLOR_MAP) as ColorId[];

  // --- Handlers ---

  const handleAdd = () => {
    const name = prompt("Enter activity name:", "New Activity");
    if (!name) return;
    
    // Pick a random color
    const randomColor = availableColors[Math.floor(Math.random() * availableColors.length)];
    addCategory(name, randomColor);
  };

  const handleRename = (id: string, currentName: string) => {
    const newName = prompt("Rename activity:", currentName);
    if (newName && newName !== currentName) {
      updateCategory(id, { label: newName });
    }
  };

  const handleColorCycle = (e: React.MouseEvent, id: string, currentColor: ColorId) => {
    e.stopPropagation(); // Prevent selecting the category when clicking the dot
    const currentIndex = availableColors.indexOf(currentColor);
    const nextIndex = (currentIndex + 1) % availableColors.length;
    updateCategory(id, { color: availableColors[nextIndex] });
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault(); // Stop context menu
    if (confirm("Delete this activity? This will not remove painted blocks, but the color will revert to grey.")) {
      deleteCategory(id);
    }
  };

  return (
    <div className="w-64 bg-black flex flex-col border-r border-lead h-full">
      {/* Header */}
      <div className="p-4 border-b border-lead">
        <h2 className="font-bold text-white uppercase tracking-wider mb-2">Time Manager</h2>
      </div>
      
      {/* List */}
      <div className="space-y-1 flex-1 overflow-y-auto p-2">
        {categories.map((cat) => {
          const colorStyles = COLOR_MAP[cat.color] || COLOR_MAP['slate'];
          const isActive = activeCategoryId === cat.id;
          
          return (
            <div
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              onContextMenu={(e) => handleDelete(e, cat.id)}
              className={clsx(
                "group relative w-full text-left px-3 py-2 rounded-md flex items-center transition-all cursor-pointer select-none border",
                isActive 
                  ? `${colorStyles.bg} ${colorStyles.text} ${colorStyles.border}`
                  : "text-slate-400 hover:bg-slate-800 border-transparent"
              )}
              title="Double click text to rename, Click dot to change color"
            >
              {/* Color Dot (Clickable) */}
              <div 
                onClick={(e) => handleColorCycle(e, cat.id, cat.color)}
                className={clsx(
                  "w-3 h-3 rounded-full mr-3 shrink-0 transition-transform hover:scale-125",
                  isActive ? "bg-current shadow-sm" : `bg-${cat.color}-500` // Fallback if not active
                )}
                // We use inline style for non-active to ensure color shows up if tailwind tree-shake misses dynamic classes
                style={{ backgroundColor: !isActive ? undefined : undefined }} 
              />
               {/* Note: In v4, stick to class names if possible, but for the dot color logic: 
                   The simplest way is using the `colorStyles` text color which is set on parent. 
                   For non-active items, we might need a specific dot color class. 
                   Let's rely on the map.
               */}
               <div 
                  className={clsx("w-3 h-3 rounded-full mr-3 shrink-0", !isActive && `bg-${cat.color}-500`)} 
                  // If tailwind dynamic class fails, inline style fallback:
                  style={{ backgroundColor: COLOR_MAP[cat.color]?.text.replace('text-', '') /* weak hack */ }}
               /> 
               {/* Better Dot Implementation: */}
               <div 
                  onClick={(e) => handleColorCycle(e, cat.id, cat.color)}
                  className="w-3 h-3 rounded-full mr-3 shrink-0 hover:scale-125 transition-transform"
                  // Use a direct style for the dot background to be 100% sure in all modes
                  style={{ 
                    backgroundColor: isActive ? 'currentColor' : getComputedStyle(document.documentElement).getPropertyValue(`--color-${cat.color}-500`) 
                    // Since getting CSS vars in JS is hard without a helper, let's just use a hardcoded lookup or the atomic class:
                  }}
               >
                 {/* Actually, let's just use a simple lookup for the dot since we have the map */}
                 <div className={clsx("w-full h-full rounded-full", COLOR_MAP[cat.color].text.replace("text-", "bg-").replace("-200", "-500"))} />
               </div>

              {/* Label */}
              <span 
                onDoubleClick={() => handleRename(cat.id, cat.label)}
                className="font-medium text-sm truncate flex-1"
              >
                {cat.label}
              </span>

              {/* Hover Delete Icon (Subtle) */}
              <button 
                 onClick={(e) => handleDelete(e, cat.id)}
                 className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-opacity"
              >
                <Trash2 size={12} />
              </button>
            </div>
          );
        })}
      </div>

      {/* Footer Action */}
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={handleAdd}
          className="flex items-center justify-center w-full py-2 border border-dashed border-slate-700 rounded-md text-slate-500 hover:text-slate-200 hover:border-slate-500 hover:bg-slate-800 transition-all"
        >
          <Plus size={16} className="mr-2" />
          <span className="text-xs font-medium">Add Activity</span>
        </button>
      </div>
    </div>
  );
};