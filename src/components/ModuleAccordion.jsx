import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Divider,
  List,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LessonItem from './LessonItem.jsx';

function ModuleAccordion({ module, onToggleLesson, nextLessonId, onDetailsOpen }) {
  return (
    <Accordion disableGutters elevation={0} sx={{ mb: 2, borderRadius: 3 }}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          borderRadius: 3,
          backgroundColor: 'action.hover',
          '& .MuiAccordionSummary-content': {
            alignItems: 'center',
          },
        }}
      >
        <Typography variant="subtitle1" fontWeight={700}>
          {module.title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <List disablePadding>
          {module.lessons.map((lesson) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              onToggle={onToggleLesson}
              highlight={lesson.id === nextLessonId}
              onDetailsOpen={onDetailsOpen}
            />
          ))}
        </List>
        <Divider sx={{ mt: 1 }} />
      </AccordionDetails>
    </Accordion>
  );
}

export default ModuleAccordion;
