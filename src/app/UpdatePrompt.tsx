import { useRegisterSW } from 'virtual:pwa-register/preact';

export function UpdatePrompt() {
  const { needRefresh, updateServiceWorker } = useRegisterSW();
  const [needs, setNeeds] = needRefresh;
  if (!needs) return null;
  return (
    <div class="update-prompt" role="status">
      <p>A new version is ready. Your saved data is kept.</p>
      <button type="button" onClick={() => (setNeeds as (v: boolean) => void)(false)}>Later</button>
      <button type="button" onClick={() => updateServiceWorker(true)}>Reload</button>
    </div>
  );
}
