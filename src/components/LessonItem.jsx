import React from 'react';
import { ListItem, ListItemIcon, ListItemText, Checkbox, Typography, IconButton, Box, Chip } from '@mui/material';
import { Bookmark, BookmarkBorder, AccessTime, Star, Info } from '@mui/icons-material';

function LessonItem({ lesson, onToggle, highlight, onDetailsOpen }) {
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <ListItem
      disablePadding
      sx={(theme) => ({
        pl: 3,
        borderRadius: 2,
        backgroundColor: highlight ? theme.palette.primary.light : 'transparent',
        mb: 1,
        transition: 'background 0.25s ease',
        '&:hover': {
          backgroundColor: theme.palette.action.hover,
        },
      })}
    >
      <ListItemIcon sx={{ minWidth: 40 }}>
        <Checkbox
          edge="start"
          checked={lesson.completed}
          onChange={() => onToggle(lesson.id)}
        />
      </ListItemIcon>
      <ListItemText
        primary={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              variant="body1"
              sx={{
                textDecoration: lesson.completed ? 'line-through' : 'none',
                color: lesson.completed ? 'text.secondary' : 'text.primary',
              }}
            >
              {lesson.title}
            </Typography>
            {lesson.bookmarked && <Bookmark color="warning" fontSize="small" />}
            {lesson.difficulty && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                <Typography variant="caption" sx={{ ml: 0.5 }}>
                  {lesson.difficulty}
                </Typography>
              </Box>
            )}
          </Box>
        }
        secondary={
          lesson.timeSpent > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
              <AccessTime sx={{ fontSize: 14, color: 'text.secondary' }} />
              <Typography variant="caption" color="text.secondary">
                {formatTime(lesson.timeSpent)} studied
              </Typography>
              {lesson.notes && (
                <Chip
                  label="Notes"
                  size="small"
                  variant="outlined"
                  sx={{ height: 18, fontSize: '0.7rem' }}
                />
              )}
            </Box>
          )
        }
      />
      <IconButton onClick={() => onDetailsOpen(lesson)} size="small" sx={{ mr: 1 }}>
        <Info />
      </IconButton>
    </ListItem>
  );
}

export default LessonItem;
