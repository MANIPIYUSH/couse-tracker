const STORAGE_KEY = 'course-progress-tracker';

function loadStorage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.warn('Unable to load progress:', error);
    return {};
  }
}

export function saveProgress(modules) {
  try {
    const persisted = loadStorage();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...persisted, modules })
    );
  } catch (error) {
    console.warn('Unable to save progress:', error);
  }
}

export function saveThemeMode(mode) {
  try {
    const persisted = loadStorage();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...persisted, mode })
    );
  } catch (error) {
    console.warn('Unable to save theme mode:', error);
  }
}

export function loadProgress() {
  const data = loadStorage();
  return data.modules || null;
}

export function loadThemeMode() {
  const data = loadStorage();
  return data.mode || 'light';
}

export function mergeCourseData(defaultModules, persisted) {
  if (!persisted || !Array.isArray(persisted.modules)) {
    return defaultModules;
  }

  return defaultModules.map((module) => {
    const persistedModule = persisted.modules.find((m) => m.id === module.id);
    if (!persistedModule) return module;

    return {
      ...module,
      lessons: module.lessons.map((lesson) => {
        const persistedLesson = persistedModule.lessons?.find((l) => l.id === lesson.id);
        return persistedLesson ? { ...lesson, ...persistedLesson } : lesson;
      }),
    };
  });
}

export function saveStudySessions(sessions) {
  try {
    const persisted = loadStorage();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...persisted, studySessions: sessions })
    );
  } catch (error) {
    console.warn('Unable to save study sessions:', error);
  }
}

export function loadStudySessions() {
  const data = loadStorage();
  return data.studySessions || [];
}
