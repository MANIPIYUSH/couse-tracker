import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Snackbar,
  Alert,
  Chip,
  Tabs,
  Tab,
} from '@mui/material';
import Header from '../components/Header.jsx';
import CourseList from '../components/CourseList.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import SearchBar from '../components/SearchBar.jsx';
import Analytics from '../components/Analytics.jsx';
import LessonDetails from '../components/LessonDetails.jsx';
import StudyTimer from '../components/StudyTimer.jsx';
import { calculateProgress } from '../utils/calculateProgress.js';
import { toggleLesson, resetProgress, setSearchQuery } from '../redux/progressSlice.js';

function Dashboard({ mode, onToggleMode }) {
  const dispatch = useDispatch();
  const { modules, searchQuery, studySessions } = useSelector((state) => state.progress);
  const progress = calculateProgress(modules);
  const [toastOpen, setToastOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [lessonDetails, setLessonDetails] = useState(null);
  const previousProgress = useRef(progress);

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;

    return modules.map((module) => ({
      ...module,
      lessons: module.lessons.filter((lesson) =>
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        module.title.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    })).filter((module) => module.lessons.length > 0);
  }, [modules, searchQuery]);

  const nextLesson = useMemo(() => {
    for (const module of modules) {
      const lesson = module.lessons.find((item) => !item.completed);
      if (lesson) {
        return { ...lesson, module: module.title };
      }
    }
    return null;
  }, [modules]);

  useEffect(() => {
    if (progress === 100 && previousProgress.current < 100) {
      setToastOpen(true);
    }
    previousProgress.current = progress;
  }, [progress]);

  const handleSearchChange = (query) => {
    dispatch(setSearchQuery(query));
  };

  const handleSearchClear = () => {
    dispatch(setSearchQuery(''));
  };

  const handleDetailsOpen = (lesson) => {
    const module = modules.find(m => m.lessons.some(l => l.id === lesson.id));
    setLessonDetails({ lesson, module });
  };

  const handleDetailsClose = () => {
    setLessonDetails(null);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ py: 4 }}>
      <Header mode={mode} onToggleMode={onToggleMode} />

      <Box sx={{ mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange} centered>
          <Tab label="Curriculum" />
          <Tab label="Analytics" />
        </Tabs>
      </Box>

      {activeTab === 0 && (
        <>
          <SearchBar
            value={searchQuery}
            onChange={handleSearchChange}
            onClear={handleSearchClear}
          />

          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card elevation={3} sx={{ p: 2, overflow: 'hidden' }}>
                <CardContent>
                  <ProgressBar value={progress} />
                  <CourseList
                    modules={filteredModules}
                    onToggleLesson={(id) => dispatch(toggleLesson(id))}
                    nextLessonId={nextLesson?.id}
                    onDetailsOpen={handleDetailsOpen}
                  />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={4}>
              <Card elevation={3} sx={{ p: 2, height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
                    Progress Summary
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    <Chip
                      label={`Modules: ${modules.length}`}
                      sx={{
                        bgcolor: '#F3E4B0',
                        color: '#3B5991',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                    <Chip
                      label={`Lessons: ${modules.reduce((sum, module) => sum + module.lessons.length, 0)}`}
                      sx={{
                        bgcolor: '#F3E4B0',
                        color: '#3B5991',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                    <Chip
                      label={`Completed: ${modules.flatMap((module) => module.lessons).filter((lesson) => lesson.completed).length}`}
                      sx={{
                        bgcolor: '#F3E4B0',
                        color: '#3B5991',
                        fontWeight: 600,
                        borderRadius: 2,
                      }}
                    />
                  </Box>
                  <Divider sx={{ mb: 3 }} />
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    {nextLesson ? 'Next lesson to continue:' : 'You completed everything!'}
                  </Typography>
                  {nextLesson ? (
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {nextLesson.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {nextLesson.module}
                      </Typography>
                    </Box>
                  ) : (
                    <Typography variant="body2" color="success.main" sx={{ mb: 3 }}>
                      Wonderful work — your course progress is complete.
                    </Typography>
                  )}

                  {nextLesson && (
                    <StudyTimer lessonId={nextLesson.id} lessonTitle={nextLesson.title} />
                  )}

                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={() => dispatch(resetProgress())}
                  >
                    Reset Progress
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}

      {activeTab === 1 && <Analytics />}

      {lessonDetails && (
        <LessonDetails
          lesson={lessonDetails.lesson}
          module={lessonDetails.module}
          open={!!lessonDetails}
          onClose={handleDetailsClose}
        />
      )}

      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={() => setToastOpen(false)} severity="success" sx={{ width: '100%' }}>
          All lessons completed — great job!
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Dashboard;
