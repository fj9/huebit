import { createContext } from 'preact';
import { useContext } from 'preact/hooks';
import { PALETTES, themed } from '../domain/palettes';

export const PaletteContext = createContext<string[]>(PALETTES[0].colors);

/** Turns a habit's stored colour into the current theme's colour. */
export function useThemed() {
  const colors = useContext(PaletteContext);
  return (stored: string) => themed(stored, colors);
}
