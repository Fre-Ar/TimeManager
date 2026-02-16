// The 16-color palette
export type ColorId = 
  | 'slate' | 'red' | 'orange' | 'amber' 
  | 'yellow' | 'lime' | 'green' | 'emerald' 
  | 'teal' | 'cyan' | 'sky' | 'blue' 
  | 'indigo' | 'violet' | 'purple' | 'fuchsia' 
  | 'pink' | 'rose';

export interface Category {
  id: string;
  label: string;
  color: ColorId;
}

// A Day is just 96 slots. 
// Each slot holds a Category ID (string) or null (empty).
export type DayGrid = (string | null)[];

// 0 = Sunday, 1 = Monday ... 6 = Saturday
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;