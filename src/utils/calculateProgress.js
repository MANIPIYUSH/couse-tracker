export function calculateProgress(modules) {
  if (!modules || modules.length === 0) {
    return 0;
  }

  const lessons = modules.flatMap((module) => module.lessons || []);
  const completedCount = lessons.filter((lesson) => lesson.completed).length;
  const percentage = lessons.length === 0 ? 0 : Math.round((completedCount / lessons.length) * 100);

  return percentage;
}
