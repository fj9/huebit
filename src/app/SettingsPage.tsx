import { COLORS } from '../domain/habits';
import { PALETTES } from '../domain/palettes';
import { paletteColors, type Settings } from '../domain/settings';
import { DataSettings } from './DataSettings';

const THEMES = [['', 'Same as phone'], ['light', 'Light'], ['dark', 'Dark']] as const;
const SIZES = [['', 'Normal'], ['large', 'Large'], ['larger', 'Larger']] as const;

type Props = { settings: Settings; onChange: (settings: Settings) => void; onRestored: () => void };

export function SettingsPage({ settings, onChange, onRestored }: Props) {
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
        <label class="choice theme-choice">
          <input
            type="radio"
            name="palette"
            checked={settings.palette === 'custom'}
            onChange={() => onChange({ ...settings, palette: 'custom', custom: settings.custom ?? paletteColors(settings) })}
          />
          <span class="theme-name">Custom</span>
        </label>
        {settings.palette === 'custom' && (
          <div class="row">
            {paletteColors(settings).map((color, i) => (
              <input
                key={i}
                type="color"
                aria-label={`Colour ${i + 1}, replaces ${COLORS[i].name}`}
                value={color}
                onInput={(e) => onChange({ ...settings, custom: paletteColors(settings).map((c, j) => (j === i ? e.currentTarget.value : c)) })}
              />
            ))}
          </div>
        )}
      </fieldset>
      <DataSettings onRestored={onRestored} />
    </div>
  );
}
