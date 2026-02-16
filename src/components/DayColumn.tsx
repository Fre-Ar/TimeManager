import React, { useMemo } from 'react';
import clsx from 'clsx';
import { useStore } from '../store';
import { formatTime } from '../utils/time';
import type { Category, DayGrid, DayOfWeek } from '../types';
import { COLOR_MAP } from '../utils/colors';
import { getDay } from 'date-fns';

interface DayColumnProps {
  date: Date;
  grid: DayGrid;
  dayOfWeek?: DayOfWeek; // Optional: Used by WeekView to force a specific column context
}

// Visual definition of a "Fused Block"
interface RenderBlock {
  startIndex: number;
  span: number;
  category: Category | null; // null = empty slot
}

export const DayColumn: React.FC<DayColumnProps> = ({ date, grid, dayOfWeek }) => {
  // 1. Store Selectors
  const categoriesMap = useStore((state) => state.categories);
  const activeCategoryId = useStore((state) => state.activeCategoryId);
  const editMode = useStore((state) => state.editMode);
  const setSlot = useStore((state) => state.setSlot);
  const setTemplateSlot = useStore((state) => state.setTemplateSlot);

  // 2. The Logic: Decide where to save data (Override vs Template)
  const handlePaint = (index: number, categoryId: string | null) => {
    // Determine the Day of Week (0-6)
    const dow = dayOfWeek ?? (getDay(date) as DayOfWeek);

    if (editMode === 'template') {
       // Saving to the "Every Monday" layer
       setTemplateSlot(dow, index, categoryId);
    } else {
       // Saving to the "This specific date" layer
       setSlot(date, index, categoryId);
    }
  };

  // 3. Interaction Handlers
  const handleMouseDown = (index: number, e: React.MouseEvent) => {
    // Prevent context menu if right clicking
    if (e.button === 2) e.preventDefault();

    if (e.buttons === 1 && activeCategoryId) {
      // Left Click + Drag = Paint Active Color
      handlePaint(index, activeCategoryId);
    } else if (e.buttons === 2) {
      // Right Click + Drag = Erase (Paint null)
      handlePaint(index, null);
    }
  };

  const handleMouseEnter = (index: number, e: React.MouseEvent) => {
    if (e.buttons === 1 && activeCategoryId) {
      handlePaint(index, activeCategoryId);
    } else if (e.buttons === 2) {
      handlePaint(index, null);
    }
  };

  // 4. The Fusion Algorithm (Merges adjacent same-colored blocks)
  const blocks = useMemo(() => {
    const result: RenderBlock[] = [];
    if (!grid || grid.length === 0) return result;

    let currentBlock: RenderBlock = {
      startIndex: 0,
      span: 1,
      category: grid[0] ? categoriesMap[grid[0]] : null,
    };

    for (let i = 1; i < grid.length; i++) {
      const categoryId = grid[i];
      const category = categoryId ? categoriesMap[categoryId] : null;

      // Check if same category as previous
      const isSame = (currentBlock.category?.id === category?.id) || 
                     (currentBlock.category === null && category === null);

      if (isSame) {
        currentBlock.span++;
      } else {
        // Push finished block and start new one
        result.push(currentBlock);
        currentBlock = { startIndex: i, span: 1, category };
      }
    }
    result.push(currentBlock); // Push the last one
    return result;
  }, [grid, categoriesMap]);

  return (
    <div 
      className={clsx(
        "flex flex-col w-full h-full relative select-none",
        // Visual indicator for Template Mode (Subtle Stripes)
        editMode === 'template' && "bg-stripes" 
      )}
      onContextMenu={(e) => e.preventDefault()} // Disable browser menu globally for this area
    >
      {blocks.map((block) => {
        // Get colors safely
        const colorStyles = block.category ? (COLOR_MAP[block.category.color] || COLOR_MAP['slate']) : null;

        return (
          <div
            key={block.startIndex}
            style={{ height: `${block.span * 20}px` }} // 20px per 15-min slot
            className={clsx(
              "relative group border-b border-white/5 box-border",
              // Background & Hover
              colorStyles ? `${colorStyles.bg} ${colorStyles.hover}` : "",
              // Left Border Indicator
              colorStyles ? `border-l-4 ${colorStyles.border}` : "border-l-4 border-transparent"
            )}
          >
              {/* INTERACTION LAYER: Invisible 15-min trigger zones */}
              <div className="absolute inset-0 flex flex-col z-10">
                  {Array.from({ length: block.span }).map((_, i) => (
                      <div 
                          key={i} 
                          className="flex-1 w-full hover:bg-white/5"
                          onMouseDown={(e) => handleMouseDown(block.startIndex + i, e)}
                          onMouseEnter={(e) => handleMouseEnter(block.startIndex + i, e)}
                          onContextMenu={(e) => e.preventDefault()}
                      />
                  ))}
              </div>

              {/* LABEL LAYER: Text Content */}
              <div className="absolute top-1 left-2 pointer-events-none z-0 text-xs font-medium truncate text-white/70">
                  {block.span > 1 && block.category && (
                      <>
                          <span className="opacity-50 mr-2 font-mono">{formatTime(block.startIndex)}</span>
                          {block.category.label}
                      </>
                  )}
              </div>
          </div>
        );
      })}
      
      {/* BACKGROUND GRID: Visual Guide lines every hour */}
      <div className="absolute inset-0 pointer-events-none -z-10 flex flex-col">
         {Array.from({ length: 24 }).map((_, i) => (
             <div key={i} className="h-20 border-b border-white/5 w-full box-border" />
         ))}
      </div>
    </div>
  );
};