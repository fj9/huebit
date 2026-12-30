export function Footer({ onAbout }: { onAbout: () => void }) {
  return (
    <footer class="app-footer">
      <span>Made by fj9</span>
      <a href="https://ko-fi.com/fjnine" target="_blank" rel="noopener noreferrer">Tip me on Ko-fi</a>
      <button type="button" class="link" onClick={onAbout}>About</button>
    </footer>
  );
}
