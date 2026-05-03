import React from 'react';
import { Box, Typography } from '@mui/material';
import ModuleAccordion from './ModuleAccordion.jsx';

function CourseList({ modules, onToggleLesson, nextLessonId, onDetailsOpen }) {
  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Course Curriculum
      </Typography>
      {modules.map((module) => (
        <ModuleAccordion
          key={module.id}
          module={module}
          onToggleLesson={onToggleLesson}
          nextLessonId={nextLessonId}
          onDetailsOpen={onDetailsOpen}
        />
      ))}
    </Box>
  );
}

export default CourseList;
