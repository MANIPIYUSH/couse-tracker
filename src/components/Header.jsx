import React from 'react';
import { Box, Typography, Stack } from '@mui/material';
import ThemeToggle from './ThemeToggle.jsx';

function Header({ mode, onToggleMode }) {
  return (
    <Box sx={{ mb: 4, pt: 4 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} alignItems="center" justifyContent="space-between" spacing={2}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
            Course Progress Tracker
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 720 }}>
            Track your curriculum, mark lessons as complete, and return to your next lesson with confidence.
          </Typography>
        </Box>
        <ThemeToggle mode={mode} onToggle={onToggleMode} />
      </Stack>
    </Box>
  );
}

export default Header;
