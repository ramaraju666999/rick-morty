import React from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import CharactersPage from './pages/CharactersPage/CharactersPage';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#97ce4c', // Rick & Morty portal green
    },
    background: {
      default: '#1a1a2e',
      paper: '#16213e',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <CharactersPage />
  </ThemeProvider>
);

export default App;
