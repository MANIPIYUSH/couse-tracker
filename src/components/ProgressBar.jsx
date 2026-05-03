import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

function ProgressBar({ value }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ letterSpacing: 0.4 }}>
          Overall progress
        </Typography>
        <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 700 }}>
          {value}% complete
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 14,
          borderRadius: 10,
          backgroundColor: 'divider',
          '& .MuiLinearProgress-bar': {
            borderRadius: 10,
            backgroundImage: 'linear-gradient(90deg, #EE7545 0%, #3B5991 100%)',
            transition: 'width 0.8s ease',
          },
        }}
      />
    </Box>
  );
}

export default ProgressBar;
