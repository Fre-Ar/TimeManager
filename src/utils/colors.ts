import type { ColorId } from "../types";

export const COLOR_MAP: Record<ColorId, { bg: string; border: string; text: string, hover: string }> = {
  slate: { bg: 'bg-slate-500/20', border: 'border-slate-500', text: 'text-slate-200', hover: 'hover:bg-slate-500/30' },
  red: { bg: 'bg-red-500/20', border: 'border-red-500', text: 'text-red-200', hover: 'hover:bg-red-500/30' },
  orange: { bg: 'bg-orange-500/20', border: 'border-orange-500', text: 'text-orange-200', hover: 'hover:bg-orange-500/30' },
  amber: { bg: 'bg-amber-500/20', border: 'border-amber-500', text: 'text-amber-200', hover: 'hover:bg-amber-500/30' },
  yellow: { bg: 'bg-yellow-500/20', border: 'border-yellow-500', text: 'text-yellow-200', hover: 'hover:bg-yellow-500/30' },
  lime: { bg: 'bg-lime-500/20', border: 'border-lime-500', text: 'text-lime-200', hover: 'hover:bg-lime-500/30' },
  green: { bg: 'bg-green-500/20', border: 'border-green-500', text: 'text-green-200', hover: 'hover:bg-green-500/30' },
  emerald: { bg: 'bg-emerald-500/20', border: 'border-emerald-500', text: 'text-emerald-200', hover: 'hover:bg-emerald-500/30' },
  teal: { bg: 'bg-teal-500/20', border: 'border-teal-500', text: 'text-teal-200', hover: 'hover:bg-teal-500/30' },
  cyan: { bg: 'bg-cyan-500/20', border: 'border-cyan-500', text: 'text-cyan-200', hover: 'hover:bg-cyan-500/30' },
  sky: { bg: 'bg-sky-500/20', border: 'border-sky-500', text: 'text-sky-200', hover: 'hover:bg-sky-500/30' },
  blue: { bg: 'bg-blue-500/20', border: 'border-blue-500', text: 'text-blue-200', hover: 'hover:bg-blue-500/30' },
  indigo: { bg: 'bg-indigo-500/20', border: 'border-indigo-500', text: 'text-indigo-200', hover: 'hover:bg-indigo-500/30' },
  violet: { bg: 'bg-violet-500/20', border: 'border-violet-500', text: 'text-violet-200', hover: 'hover:bg-violet-500/30' },
  purple: { bg: 'bg-purple-500/20', border: 'border-purple-500', text: 'text-purple-200', hover: 'hover:bg-purple-500/30' },
  fuchsia: { bg: 'bg-fuchsia-500/20', border: 'border-fuchsia-500', text: 'text-fuchsia-200', hover: 'hover:bg-fuchsia-500/30' },
  pink: { bg: 'bg-pink-500/20', border: 'border-pink-500', text: 'text-pink-200', hover: 'hover:bg-pink-500/30' },
  rose: { bg: 'bg-rose-500/20', border: 'border-rose-500', text: 'text-rose-200', hover: 'hover:bg-rose-500/30' },
};