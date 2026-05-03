import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  LinearProgress,
  Chip,
  Stack,
} from '@mui/material';
import {
  TrendingUp,
  AccessTime,
  CheckCircle,
  Bookmark,
  Star,
} from '@mui/icons-material';

function Analytics() {
  const { modules, studySessions } = useSelector((state) => state.progress);

  const stats = useMemo(() => {
    const allLessons = modules.flatMap(module => module.lessons);
    const completedLessons = allLessons.filter(lesson => lesson.completed);
    const bookmarkedLessons = allLessons.filter(lesson => lesson.bookmarked);
    const totalTimeSpent = allLessons.reduce((sum, lesson) => sum + (lesson.timeSpent || 0), 0);
    const ratedLessons = allLessons.filter(lesson => lesson.difficulty);

    const averageDifficulty = ratedLessons.length > 0
      ? ratedLessons.reduce((sum, lesson) => sum + lesson.difficulty, 0) / ratedLessons.length
      : 0;

    const totalSessions = studySessions.length;
    const averageSessionTime = totalSessions > 0
      ? studySessions.reduce((sum, session) => sum + (session.duration || 0), 0) / totalSessions
      : 0;

    return {
      totalLessons: allLessons.length,
      completedLessons: completedLessons.length,
      bookmarkedLessons: bookmarkedLessons.length,
      totalTimeSpent,
      averageDifficulty: Math.round(averageDifficulty * 10) / 10,
      totalSessions,
      averageSessionTime: Math.round(averageSessionTime),
    };
  }, [modules, studySessions]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const progressPercentage = stats.totalLessons > 0
    ? Math.round((stats.completedLessons / stats.totalLessons) * 100)
    : 0;

  return (
    <Box>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 700, mb: 3 }}>
        Learning Analytics
      </Typography>

      <Grid container spacing={2}>
        {/* Overall Progress */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <TrendingUp color="primary" />
                <Typography variant="subtitle1" fontWeight={600}>
                  Overall Progress
                </Typography>
              </Box>
              <Typography variant="h4" color="primary" sx={{ mb: 1 }}>
                {progressPercentage}%
              </Typography>
              <LinearProgress
                variant="determinate"
                value={progressPercentage}
                sx={{
                  height: 8,
                  borderRadius: 4,
                  mb: 1,
                  backgroundColor: 'divider',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 4,
                    backgroundImage: 'linear-gradient(90deg, #EE7545 0%, #3B5991 100%)',
                  },
                }}
              />
              <Typography variant="body2" color="text.secondary">
                {stats.completedLessons} of {stats.totalLessons} lessons completed
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Stats Grid */}
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <CheckCircle color="success" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="success.main">
                {stats.completedLessons}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Completed Lessons
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <AccessTime color="info" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="info.main">
                {formatTime(stats.totalTimeSpent)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Study Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Bookmark color="warning" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="warning.main">
                {stats.bookmarkedLessons}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Bookmarked Lessons
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 2, height: '100%' }}>
            <CardContent sx={{ textAlign: 'center' }}>
              <Star color="secondary" sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="h4" color="secondary.main">
                {stats.averageDifficulty.toFixed(1)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Difficulty
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Study Sessions */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Study Sessions
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                <Chip
                  label={`${stats.totalSessions} sessions`}
                  sx={{ bgcolor: '#F3E4B0', color: '#3B5991' }}
                />
                <Chip
                  label={`Avg: ${formatTime(stats.averageSessionTime)}`}
                  sx={{ bgcolor: '#F3E4B0', color: '#3B5991' }}
                />
              </Stack>
              {studySessions.length > 0 && (
                <Box sx={{ maxHeight: 200, overflowY: 'auto' }}>
                  {studySessions.slice(-5).reverse().map((session) => (
                    <Box
                      key={session.id}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 1,
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="body2">
                        Lesson {session.lessonId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatTime(session.duration || 0)}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Analytics;