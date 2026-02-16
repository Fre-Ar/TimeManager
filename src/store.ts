import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { format, getDay } from 'date-fns';
import { v4 as uuidv4 } from 'uuid';
import type { Category, DayGrid, DayOfWeek } from './types';

type EditMode = 'schedule' | 'template';

interface AppState {
  // Data
  categories: Record<string, Category>;
  templates: Record<DayOfWeek, DayGrid>;
  overrides: Record<string, DayGrid>; // Key: "YYYY-MM-DD"
  activeCategoryId: string | null;
  editMode: EditMode;

  // Actions
  addCategory: (label: string, color: Category['color']) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  setActiveCategory: (id: string) => void;

  // The Core Logic: Painting the grid
  setSlot: (date: Date, index: number, categoryId: string | null) => void;
  setEditMode: (mode: EditMode) => void;
  setTemplateSlot: (dayOfWeek: DayOfWeek, index: number, categoryId: string | null) => void;
  
  
  // Helpers
  getGridForDate: (date: Date) => DayGrid;
}

// Helper: Create an empty day (96 nulls)
const createEmptyDay = (): DayGrid => Array(96).fill(null);

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      categories: {
        'default-work': { id: 'default-work', label: 'Deep Work', color: 'blue' },
        'default-rest': { id: 'default-rest', label: 'Rest', color: 'emerald' },
      },

      activeCategoryId: null,
      
      // Initialize templates for all 7 days
      templates: {
        0: createEmptyDay(), 1: createEmptyDay(), 2: createEmptyDay(),
        3: createEmptyDay(), 4: createEmptyDay(), 5: createEmptyDay(),
        6: createEmptyDay(),
      },

      editMode: 'schedule',
      
      overrides: {},

      addCategory: (label, color) => set((state) => {
        const id = uuidv4();
        return { categories: { ...state.categories, [id]: { id, label, color } } };
      }),

      updateCategory: (id, updates) => set((state) => ({
        categories: {
          ...state.categories,
          [id]: { ...state.categories[id], ...updates },
        },
      })),

      deleteCategory: (id) => set((state) => {
        const newCats = { ...state.categories };
        delete newCats[id];
        return { categories: newCats };
      }),

      setActiveCategory: (id) => set({ activeCategoryId: id }),

      // The "Layered" Selector
      getGridForDate: (date) => {
        const state = get();
        const dateKey = format(date, 'yyyy-MM-dd');
        const dayOfWeek = getDay(date) as DayOfWeek;

        // 1. Check for specific date override
        if (state.overrides[dateKey]) {
          return state.overrides[dateKey];
        }

        // 2. Fallback to weekly template
        return state.templates[dayOfWeek];
      },

      // The "Paint" Action
      setSlot: (date, index, categoryId) => set((state) => {
        const dateKey = format(date, 'yyyy-MM-dd');
        const dayOfWeek = getDay(date) as DayOfWeek;

        // Determine if we are editing an existing override or starting a new one
        let currentGrid = state.overrides[dateKey];

        // If no override exists yet, we must "fork" the template
        if (!currentGrid) {
          currentGrid = [...state.templates[dayOfWeek]]; // Shallow copy the template
        } else {
          currentGrid = [...currentGrid]; // Shallow copy the override
        }

        // Apply the change
        currentGrid[index] = categoryId;

        return {
          overrides: {
            ...state.overrides,
            [dateKey]: currentGrid,
          },
        };
      }),

      setEditMode: (mode) => set({ editMode: mode }),

      setTemplateSlot: (dayOfWeek, index, categoryId) => set((state) => {
        const currentTemplate = [...state.templates[dayOfWeek]];
        currentTemplate[index] = categoryId;
        return {
            templates: {
                ...state.templates,
                [dayOfWeek]: currentTemplate
            }
        };
      }),
    }),
    {
      name: 'timeblocker-storage', // Key in localStorage
    }
  )
);