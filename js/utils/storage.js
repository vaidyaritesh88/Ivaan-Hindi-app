// LocalStorage helpers for progress persistence

const STORAGE_KEY = 'hindi_seekho_progress';

const defaultProgress = {
  currentLevel: null,
  completedLevels: [],
  stars: {},
  badges: [],
  streakDays: 0,
  lastPlayedDate: null,
  settings: {
    audioEnabled: true,
    difficulty: null, // set on first launch
  },
};

export function getProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...defaultProgress, ...JSON.parse(saved) };
    }
  } catch (e) {
    console.warn('Failed to load progress:', e);
  }
  return { ...defaultProgress };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn('Failed to save progress:', e);
  }
}

export function updateProgress(updates) {
  const current = getProgress();
  const updated = { ...current, ...updates };
  saveProgress(updated);
  return updated;
}

export function completeLevel(levelId, starCount) {
  const progress = getProgress();

  if (!progress.completedLevels.includes(levelId)) {
    progress.completedLevels.push(levelId);
  }

  // Update stars (keep the higher score)
  const existing = progress.stars[levelId] || 0;
  progress.stars[levelId] = Math.max(existing, starCount);

  // Update streak
  const today = new Date().toISOString().split('T')[0];
  if (progress.lastPlayedDate) {
    const last = new Date(progress.lastPlayedDate);
    const diff = Math.floor((new Date(today) - last) / (1000 * 60 * 60 * 24));
    if (diff === 1) {
      progress.streakDays += 1;
    } else if (diff > 1) {
      progress.streakDays = 1;
    }
  } else {
    progress.streakDays = 1;
  }
  progress.lastPlayedDate = today;

  saveProgress(progress);
  return progress;
}

export function isLevelUnlocked(levelId, progress) {
  // First level is always unlocked
  if (levelId === '1a') return true;

  // Levels unlocked based on difficulty selection
  const diffStarts = { beginner: '1a', intermediate: '5a', advanced: '8a' };
  if (progress.settings.difficulty) {
    const start = diffStarts[progress.settings.difficulty];
    if (levelId === start) return true;
  }

  // Previous level must be completed
  const allLevelIds = [
    '1a', '1b', '1c', '2a', '2b', '3a', '3b', '4a', '4b', '4c',
    '5a', '5b', '5c', '6a', '6b', '7a', '7b',
    '8a', '8b', '9a', '9b', '10a', '10b'
  ];

  const idx = allLevelIds.indexOf(levelId);
  if (idx <= 0) return true;

  return progress.completedLevels.includes(allLevelIds[idx - 1]);
}

export function getTotalStars(progress) {
  return Object.values(progress.stars).reduce((sum, s) => sum + s, 0);
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...defaultProgress };
}
