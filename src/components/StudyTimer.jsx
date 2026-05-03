import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
} from '@mui/material';
import {
  PlayArrow,
  Pause,
  Stop,
  AccessTime,
} from '@mui/icons-material';
import { startStudySession, endStudySession } from '../redux/progressSlice.js';

function StudyTimer({ lessonId, lessonTitle }) {
  const dispatch = useDispatch();
  const currentSession = useSelector((state) => state.progress.currentSession);
  const [elapsedTime, setElapsedTime] = useState(0);

  const isActive = currentSession && currentSession.lessonId === lessonId;

  useEffect(() => {
    let interval;
    if (isActive) {
      interval = setInterval(() => {
        const now = new Date();
        const start = new Date(currentSession.startTime);
        setElapsedTime(Math.floor((now - start) / 1000));
      }, 1000);
    } else {
      setElapsedTime(0);
    }

    return () => clearInterval(interval);
  }, [isActive, currentSession]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    dispatch(startStudySession({ lessonId }));
  };

  const handleStop = () => {
    dispatch(endStudySession());
  };

  return (
    <Card sx={{ mb: 2, borderRadius: 2 }}>
      <CardContent sx={{ pb: 2 }}>
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
          <AccessTime color="primary" />
          <Typography variant="subtitle2">
            Study Session
          </Typography>
          {isActive && (
            <Chip
              label="Active"
              color="success"
              size="small"
              sx={{ ml: 'auto' }}
            />
          )}
        </Stack>

        <Typography
          variant="h4"
          component="div"
          sx={{
            fontFamily: 'monospace',
            textAlign: 'center',
            mb: 2,
            color: isActive ? 'primary.main' : 'text.secondary',
          }}
        >
          {formatTime(elapsedTime)}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          {!isActive ? (
            <Button
              variant="contained"
              startIcon={<PlayArrow />}
              onClick={handleStart}
              size="small"
            >
              Start Session
            </Button>
          ) : (
            <Button
              variant="outlined"
              color="error"
              startIcon={<Stop />}
              onClick={handleStop}
              size="small"
            >
              End Session
            </Button>
          )}
        </Box>

        {isActive && (
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', textAlign: 'center', mt: 1 }}>
            Studying: {lessonTitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

export default StudyTimer;