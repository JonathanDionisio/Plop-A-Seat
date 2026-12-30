// Light or dark. Follows the device until the player chooses.
const KEY = 'plop-theme';

export function loadTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* storage is blocked */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function saveTheme(theme) {
  try { localStorage.setItem(KEY, theme); } catch { /* storage is blocked */ }
}
