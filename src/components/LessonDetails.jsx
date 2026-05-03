import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Rating,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Stack,
} from '@mui/material';
import {
  BookmarkBorder,
  Bookmark,
  AccessTime,
  Notes,
  Link as LinkIcon,
  Delete,
  Add,
} from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import {
  updateLessonNotes,
  toggleBookmark,
  setDifficulty,
  addResource,
  removeResource,
} from '../redux/progressSlice.js';

function LessonDetails({ lesson, module, open, onClose }) {
  const dispatch = useDispatch();
  const [notes, setNotes] = useState(lesson.notes || '');
  const [newResource, setNewResource] = useState('');

  const handleSaveNotes = () => {
    dispatch(updateLessonNotes({ lessonId: lesson.id, notes }));
  };

  const handleToggleBookmark = () => {
    dispatch(toggleBookmark(lesson.id));
  };

  const handleDifficultyChange = (event, newValue) => {
    dispatch(setDifficulty({ lessonId: lesson.id, difficulty: newValue }));
  };

  const handleAddResource = () => {
    if (newResource.trim()) {
      dispatch(addResource({
        lessonId: lesson.id,
        resource: { title: newResource.trim(), url: '', type: 'link' }
      }));
      setNewResource('');
    }
  };

  const handleRemoveResource = (index) => {
    dispatch(removeResource({ lessonId: lesson.id, resourceIndex: index }));
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" component="div">
            {lesson.title}
          </Typography>
          <IconButton onClick={handleToggleBookmark} color={lesson.bookmarked ? 'primary' : 'default'}>
            {lesson.bookmarked ? <Bookmark /> : <BookmarkBorder />}
          </IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary">
          {module.title}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3}>
          {/* Status and Time */}
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            <Chip
              label={lesson.completed ? 'Completed' : 'In Progress'}
              color={lesson.completed ? 'success' : 'info'}
              size="small"
            />
            {lesson.timeSpent > 0 && (
              <Chip
                icon={<AccessTime />}
                label={`${formatTime(lesson.timeSpent)} spent`}
                variant="outlined"
                size="small"
              />
            )}
          </Box>

          {/* Difficulty Rating */}
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Difficulty Level
            </Typography>
            <Rating
              value={lesson.difficulty || 0}
              onChange={handleDifficultyChange}
              max={5}
              size="large"
            />
          </Box>

          <Divider />

          {/* Notes */}
          <Box>
            <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Notes fontSize="small" />
              Personal Notes
            </Typography>
            <TextField
              multiline
              rows={4}
              fullWidth
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your notes, key points, or reminders here..."
              variant="outlined"
            />
          </Box>

          <Divider />

          {/* Resources */}
          <Box>
            <Typography variant="subtitle2" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LinkIcon fontSize="small" />
              Resources & Links
            </Typography>

            <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
              <TextField
                fullWidth
                size="small"
                value={newResource}
                onChange={(e) => setNewResource(e.target.value)}
                placeholder="Add a resource URL or title..."
                onKeyPress={(e) => e.key === 'Enter' && handleAddResource()}
              />
              <Button
                variant="contained"
                onClick={handleAddResource}
                startIcon={<Add />}
                disabled={!newResource.trim()}
              >
                Add
              </Button>
            </Box>

            <List dense>
              {lesson.resources?.map((resource, index) => (
                <ListItem key={index} sx={{ px: 0 }}>
                  <ListItemText
                    primary={resource.title}
                    secondary={resource.url}
                  />
                  <ListItemSecondaryAction>
                    <IconButton
                      edge="end"
                      onClick={() => handleRemoveResource(index)}
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              ))}
            </List>
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
        <Button onClick={handleSaveNotes} variant="contained">
          Save Notes
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default LessonDetails;