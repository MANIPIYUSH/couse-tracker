import { createSlice } from '@reduxjs/toolkit';
import { loadProgress, mergeCourseData } from '../utils/storage.js';

const courseData = {
  id: 1,
  title: 'Frontend Mastery',
  modules: [
    {
      id: 1,
      title: 'HTML & CSS Basics',
      lessons: [
        {
          id: 1,
          title: 'Introduction to HTML',
          completed: false,
          notes: '',
          bookmarked: false,
          difficulty: null,
          timeSpent: 0,
          lastAccessed: null,
          resources: []
        },
        {
          id: 2,
          title: 'CSS Fundamentals',
          completed: false,
          notes: '',
          bookmarked: false,
          difficulty: null,
          timeSpent: 0,
          lastAccessed: null,
          resources: []
        },
      ],
    },
    {
      id: 2,
      title: 'JavaScript',
      lessons: [
        {
          id: 3,
          title: 'JS Basics',
          completed: false,
          notes: '',
          bookmarked: false,
          difficulty: null,
          timeSpent: 0,
          lastAccessed: null,
          resources: []
        },
        {
          id: 4,
          title: 'ES6 Concepts',
          completed: false,
          notes: '',
          bookmarked: false,
          difficulty: null,
          timeSpent: 0,
          lastAccessed: null,
          resources: []
        },
      ],
    },
  ],
};

const initialState = {
  modules: mergeCourseData(courseData.modules, loadProgress()),
  studySessions: [],
  searchQuery: '',
  currentSession: null,
};

const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    toggleLesson(state, action) {
      const lessonId = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                completed: !lesson.completed,
                lastAccessed: new Date().toISOString()
              }
            : lesson
        ),
      }));
    },
    resetProgress(state) {
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) => ({
          ...lesson,
          completed: false,
          timeSpent: 0,
          lastAccessed: null
        })),
      }));
      state.studySessions = [];
    },
    updateLessonNotes(state, action) {
      const { lessonId, notes } = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, notes } : lesson
        ),
      }));
    },
    toggleBookmark(state, action) {
      const lessonId = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, bookmarked: !lesson.bookmarked } : lesson
        ),
      }));
    },
    setDifficulty(state, action) {
      const { lessonId, difficulty } = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, difficulty } : lesson
        ),
      }));
    },
    addTimeSpent(state, action) {
      const { lessonId, time } = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                timeSpent: lesson.timeSpent + time,
                lastAccessed: new Date().toISOString()
              }
            : lesson
        ),
      }));
    },
    startStudySession(state, action) {
      const { lessonId } = action.payload;
      const session = {
        id: Date.now(),
        lessonId,
        startTime: new Date().toISOString(),
        endTime: null,
        duration: 0,
      };
      state.currentSession = session;
      state.studySessions.push(session);
    },
    endStudySession(state) {
      if (state.currentSession) {
        const endTime = new Date();
        const startTime = new Date(state.currentSession.startTime);
        const duration = Math.floor((endTime - startTime) / 1000); // in seconds

        state.currentSession.endTime = endTime.toISOString();
        state.currentSession.duration = duration;

        // Update lesson time spent
        state.modules = state.modules.map((module) => ({
          ...module,
          lessons: module.lessons.map((lesson) =>
            lesson.id === state.currentSession.lessonId
              ? { ...lesson, timeSpent: lesson.timeSpent + duration }
              : lesson
          ),
        }));

        state.currentSession = null;
      }
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    addResource(state, action) {
      const { lessonId, resource } = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId
            ? { ...lesson, resources: [...lesson.resources, resource] }
            : lesson
        ),
      }));
    },
    removeResource(state, action) {
      const { lessonId, resourceIndex } = action.payload;
      state.modules = state.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId
            ? {
                ...lesson,
                resources: lesson.resources.filter((_, index) => index !== resourceIndex)
              }
            : lesson
        ),
      }));
    },
  },
});

export const {
  toggleLesson,
  resetProgress,
  updateLessonNotes,
  toggleBookmark,
  setDifficulty,
  addTimeSpent,
  startStudySession,
  endStudySession,
  setSearchQuery,
  addResource,
  removeResource,
} = progressSlice.actions;
export default progressSlice.reducer;
