import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Container, Box, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Dashboard from './pages/Dashboard.jsx';
import { saveProgress, loadThemeMode, saveThemeMode, saveStudySessions } from './utils/storage.js';

function App() {
  const [mode, setMode] = useState(loadThemeMode());
  const { modules, studySessions } = useSelector((state) => state.progress);

  useEffect(() => {
    saveProgress(modules);
  }, [modules]);

  useEffect(() => {
    saveStudySessions(studySessions);
  }, [studySessions]);

  useEffect(() => {
    saveThemeMode(mode);
  }, [mode]);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: '#EE7545' },
          secondary: { main: '#3B5991' },
          info: { main: '#0366DA' },
          success: { main: '#54A73B' },
          error: { main: '#E1303B' },
          warning: { main: '#E4C453' },
          neutral: { main: '#777777' },
          background: {
            default: mode === 'dark' ? '#08111f' : '#FFF8F1',
            paper: mode === 'dark' ? '#0f172a' : '#ffffff',
          },
          text: {
            primary: mode === 'dark' ? '#f8fafc' : '#111827',
            secondary: mode === 'dark' ? '#cbd5e1' : '#4b5563',
          },
          divider: mode === 'dark' ? '#334155' : '#e5e7eb',
          accent: { main: '#E4C453' },
        },
        shape: {
          borderRadius: 18,
        },
        components: {
          MuiPaper: {
            styleOverrides: {
              root: {
                transition: 'all 0.3s ease',
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: 'none',
                borderRadius: 12,
              },
            },
          },
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: mode === 'dark'
            ? 'radial-gradient(circle at top, rgba(238,117,69,0.12), transparent 30%), #08111f'
            : 'radial-gradient(circle at top, rgba(238,117,69,0.16), transparent 30%), #fff8f1',
          py: 4,
          transition: 'background 0.4s ease',
        }}
      >
        <Container maxWidth="lg">
          <Dashboard mode={mode} onToggleMode={() => setMode((prev) => (prev === 'light' ? 'dark' : 'light'))} />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
