// Typing calculations & LocalStorage helpers

const HISTORY_STORAGE_KEY = 'typing_test_history_v1';
const SETTINGS_STORAGE_KEY = 'typing_test_settings_v1';

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  soundEnabled: true,
  showLiveWpm: true,
  showLiveAccuracy: true,
  fontSize: 'medium' // 'small', 'medium', 'large'
};

/**
 * Calculates Words Per Minute (WPM)
 * Standard formula: (Typed Characters / 5) / (Elapsed Minutes)
 */
export function calculateWPM(correctChars, elapsedSeconds) {
  if (!elapsedSeconds || elapsedSeconds <= 0 || !correctChars) return 0;
  const minutes = elapsedSeconds / 60;
  const standardWords = correctChars / 5;
  return Math.max(0, Math.round(standardWords / minutes));
}

/**
 * Calculates Raw WPM (including incorrect characters)
 */
export function calculateRawWPM(totalTypedChars, elapsedSeconds) {
  if (!elapsedSeconds || elapsedSeconds <= 0 || !totalTypedChars) return 0;
  const minutes = elapsedSeconds / 60;
  const standardWords = totalTypedChars / 5;
  return Math.max(0, Math.round(standardWords / minutes));
}

/**
 * Calculates Typing Accuracy Percentage
 */
export function calculateAccuracy(correctChars, totalTyped) {
  if (!totalTyped || totalTyped <= 0) return 100;
  const percentage = (correctChars / totalTyped) * 100;
  return Math.min(100, Math.max(0, Math.round(percentage)));
}

/**
 * Returns performance feedback badge and advice text based on WPM
 */
export function getPerformanceFeedback(wpm, accuracy) {
  if (wpm >= 90) {
    return {
      tier: 'Master Typist',
      emoji: '🏆',
      message: "Excellent! You're a typing pro with extraordinary speed and control.",
      color: '#10b981'
    };
  } else if (wpm >= 70) {
    return {
      tier: 'Advanced',
      emoji: '⚡',
      message: "Great job! You're above average and typing smoothly.",
      color: '#6366f1'
    };
  } else if (wpm >= 50) {
    return {
      tier: 'Proficient',
      emoji: '👍',
      message: "Good work! Keep practicing regularly to build muscle memory.",
      color: '#8b5cf6'
    };
  } else {
    return {
      tier: 'Beginner',
      emoji: '🌱',
      message: "Nice start! Focus on finger placement and accuracy to improve speed.",
      color: '#ec4899'
    };
  }
}

/**
 * LocalStorage: Get saved test history
 */
export function getStoredHistory() {
  try {
    const data = localStorage.getItem(HISTORY_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("Failed to read history from localStorage", err);
    return [];
  }
}

/**
 * LocalStorage: Save new test entry
 */
export function saveTestResult(result) {
  try {
    const history = getStoredHistory();
    const newEntry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      timeStr: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      wpm: result.wpm,
      accuracy: result.accuracy,
      errors: result.errors,
      duration: result.duration,
      difficulty: result.difficulty,
      mode: result.mode,
      correctChars: result.correctChars,
      incorrectChars: result.incorrectChars,
      wordsTyped: result.wordsTyped
    };
    const updated = [newEntry, ...history].slice(0, 50); // Keep max 50 entries
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (err) {
    console.error("Failed to save result to localStorage", err);
    return [];
  }
}

/**
 * LocalStorage: Clear all history
 */
export function clearStoredHistory() {
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    return [];
  } catch (err) {
    console.error("Failed to clear history", err);
    return [];
  }
}

/**
 * LocalStorage: Get saved settings
 */
export function getStoredSettings() {
  try {
    const data = localStorage.getItem(SETTINGS_STORAGE_KEY);
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
  } catch (err) {
    return DEFAULT_SETTINGS;
  }
}

/**
 * LocalStorage: Save settings
 */
export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error("Failed to save settings", err);
  }
}
