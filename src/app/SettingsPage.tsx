import { PALETTES } from '../domain/palettes';
import type { Settings } from '../domain/settings';

const THEMES = [['', 'Same as phone'], ['light', 'Light'], ['dark', 'Dark']] as const;
const SIZES = [['', 'Normal'], ['large', 'Large'], ['larger', 'Larger']] as const;

type Props = { settings: Settings; onChange: (settings: Settings) => void };

export function SettingsPage({ settings, onChange }: Props) {
  return (
    <div class="settings">
      <h2>Settings</h2>
      <fieldset>
        <legend>Appearance</legend>
        {THEMES.map(([value, label]) => (
          <label key={value} class="choice">
            <input type="radio" name="theme" checked={settings.theme === value} onChange={() => onChange({ ...settings, theme: value })} /> {label}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Text size</legend>
        {SIZES.map(([value, label]) => (
          <label key={value} class="choice">
            <input type="radio" name="size" checked={settings.textSize === value} onChange={() => onChange({ ...settings, textSize: value })} /> {label}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Colour theme</legend>
        {PALETTES.map((p) => (
          <label key={p.id} class="choice theme-choice">
            <input type="radio" name="palette" checked={(settings.palette ?? 'classic') === p.id} onChange={() => onChange({ ...settings, palette: p.id })} />
            <span class="theme-name">{p.name}</span>
            <span aria-hidden="true">{p.colors.map((c) => <span key={c} class="dot" style={{ background: c }} />)}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
