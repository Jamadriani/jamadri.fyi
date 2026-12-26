export const currentTheme = () => document.documentElement.dataset.theme;

export function toggleTheme() {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch {}
  dispatchEvent(new Event('themechange'));
}
