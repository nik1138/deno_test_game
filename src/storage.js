// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'deno-test-game-theme',
  language: 'deno-test-game-language',
  questionMode: 'deno-test-game-question-mode',
  questionTopics: 'deno-test-game-question-topics',
  gameMode: 'deno-test-game-game-mode',
  timer: 'deno-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
