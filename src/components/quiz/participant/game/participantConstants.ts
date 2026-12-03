/**
 * HSD Arena - Participant Game Constants
 *
 * Shared constants for question option colors and labels.
 */

export const OPTION_COLORS = [
    { bg: 'bg-teal-500', hover: 'hover:bg-teal-600', border: 'border-teal-400' },
    { bg: 'bg-pink-500', hover: 'hover:bg-pink-600', border: 'border-pink-400' },
    { bg: 'bg-purple-500', hover: 'hover:bg-purple-600', border: 'border-purple-400' },
    { bg: 'bg-orange-500', hover: 'hover:bg-orange-600', border: 'border-orange-400' },
    // Extra colors for questions with more than 4 options (e.g. 5-option polls)
    { bg: 'bg-sky-500', hover: 'hover:bg-sky-600', border: 'border-sky-400' },
    { bg: 'bg-lime-600', hover: 'hover:bg-lime-700', border: 'border-lime-500' },
    { bg: 'bg-rose-600', hover: 'hover:bg-rose-700', border: 'border-rose-500' },
    { bg: 'bg-indigo-500', hover: 'hover:bg-indigo-600', border: 'border-indigo-400' },
    { bg: 'bg-amber-500', hover: 'hover:bg-amber-600', border: 'border-amber-400' },
    { bg: 'bg-cyan-600', hover: 'hover:bg-cyan-700', border: 'border-cyan-500' },
] as const;

export const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'] as const;
