import { COLORS } from './habits';

// A habit stores one of the classic colours. A theme swaps it for the colour in the same position.
export type PaletteId = 'classic' | 'pastel' | 'earth' | 'jewel';
export const PALETTES: { id: PaletteId; name: string; colors: string[] }[] = [
  { id: 'classic', name: 'Classic', colors: COLORS.map((c) => c.value) },
  { id: 'pastel', name: 'Pastel', colors: ['#f9a8d4', '#fdba74', '#fde047', '#86efac', '#5eead4', '#93c5fd', '#c4b5fd'] },
  { id: 'earth', name: 'Earth', colors: ['#c2675a', '#c8813a', '#c9a227', '#7a9a4e', '#4f9187', '#5f7fa3', '#8d6e97'] },
  { id: 'jewel', name: 'Jewel', colors: ['#be185d', '#c2410c', '#a16207', '#15803d', '#0f766e', '#1d4ed8', '#6d28d9'] },
];

/** The colour to show for a stored habit colour. Unknown colours are shown as they are. */
export function themed(stored: string, colors: string[]): string {
  const i = COLORS.findIndex((c) => c.value === stored);
  return colors[i] ?? stored;
}
