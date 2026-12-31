import { bounds, periodTitle, shift, VIEWS, type View } from '../domain/period';

export type Period = { view: View; anchor: string };
type Props = { period: Period; today: string; onChange: (period: Period) => void };

export function PeriodNav({ period, today, onChange }: Props) {
  const { view, anchor } = period;
  const move = (n: number) => onChange({ view, anchor: shift(view, anchor, n, today) });
  const name = view[0].toUpperCase() + view.slice(1);
  return (
    <>
      <div class="row views" role="group" aria-label="View">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" aria-pressed={v.id === view} onClick={() => onChange({ view: v.id, anchor })}>{v.label}</button>
        ))}
      </div>
      <div class="period-nav">
        <button type="button" aria-label={`Previous ${name.toLowerCase()}`} onClick={() => move(-1)}>‹</button>
        <h2 aria-live="polite">{periodTitle(view, anchor)}</h2>
        <button type="button" aria-label={`Next ${name.toLowerCase()}`} disabled={bounds(view, anchor).last >= today} onClick={() => move(1)}>›</button>
      </div>
    </>
  );
}
