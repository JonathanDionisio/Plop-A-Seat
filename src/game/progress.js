// Saves how many levels are solved, in the browser.
const KEY = 'plop-seats';

export function loadProgress() {
  try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; }
}

export function saveProgress(count) {
  try { localStorage.setItem(KEY, count); } catch { /* storage is blocked */ }
}
