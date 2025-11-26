import { createTheme, PaletteMode } from '@mui/material/styles'

export const getTheme = (mode: PaletteMode) => createTheme({
  palette: {
    mode,
    primary: {
      main: '#4A90E2',
      light: '#62b5f6',
      dark: '#2E5C8A',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#5CB85C',
      light: '#7ACC7A',
      dark: '#4A9A4A',
      contrastText: '#ffffff',
    },
    background: {
      default: mode === 'light' ? '#F5F7FA' : '#121212',
      paper: mode === 'light' ? '#FFFFFF' : '#1E1E1E',
    },
    success: {
      main: '#5CB85C',
      light: '#7ACC7A',
      dark: '#4A9A4A',
    },
    warning: {
      main: '#F7B731',
      light: '#F9CA5B',
      dark: '#E5A520',
    },
    error: {
      main: '#E74C3C',
      light: '#EC7063',
      dark: '#C0392B',
    },
    info: {
      main: '#4A90E2',
      light: '#62b5f6',
      dark: '#2E5C8A',
    },
    text: {
      primary: mode === 'light' ? '#2C3E50' : '#FFFFFF',
      secondary: mode === 'light' ? '#7F8C8D' : '#B0B0B0',
    },
    divider: mode === 'light' ? 'rgba(74, 144, 226, 0.12)' : 'rgba(255, 255, 255, 0.12)',
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
      fontSize: '3rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
      color: '#2C3E50',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.3,
      color: '#2C3E50',
    },
    h3: {
      fontWeight: 700,
      fontSize: '2rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
      color: '#2C3E50',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.75rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.4,
      color: '#2C3E50',
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.5rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.4,
      color: '#2C3E50',
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem',
      letterSpacing: '-0.005em',
      lineHeight: 1.5,
      color: '#2C3E50',
    },
    body1: {
      fontSize: '1rem',
      letterSpacing: '0.01em',
      lineHeight: 1.6,
      color: '#2C3E50',
    },
    body2: {
      fontSize: '0.875rem',
      letterSpacing: '0.01em',
      lineHeight: 1.6,
      color: '#7F8C8D',
    },
    button: {
      fontWeight: 600,
      letterSpacing: '0.02em',
      textTransform: 'none',
      fontSize: '0.95rem',
    },
    subtitle1: {
      fontSize: '1.1rem',
      fontWeight: 500,
      letterSpacing: '0.01em',
      lineHeight: 1.5,
      color: '#7F8C8D',
    },
    subtitle2: {
      fontSize: '0.95rem',
      fontWeight: 500,
      letterSpacing: '0.01em',
      lineHeight: 1.5,
      color: '#7F8C8D',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(74, 144, 226, 0.08)',
    '0px 4px 8px rgba(74, 144, 226, 0.1)',
    '0px 6px 12px rgba(74, 144, 226, 0.12)',
    '0px 8px 16px rgba(74, 144, 226, 0.14)',
    '0px 10px 20px rgba(74, 144, 226, 0.16)',
    '0px 12px 24px rgba(74, 144, 226, 0.18)',
    '0px 14px 28px rgba(74, 144, 226, 0.2)',
    '0px 16px 32px rgba(74, 144, 226, 0.22)',
    '0px 18px 36px rgba(74, 144, 226, 0.24)',
    '0px 20px 40px rgba(74, 144, 226, 0.26)',
    '0px 22px 44px rgba(74, 144, 226, 0.28)',
    '0px 24px 48px rgba(74, 144, 226, 0.3)',
    '0px 26px 52px rgba(74, 144, 226, 0.32)',
    '0px 28px 56px rgba(74, 144, 226, 0.34)',
    '0px 30px 60px rgba(74, 144, 226, 0.36)',
    '0px 32px 64px rgba(74, 144, 226, 0.38)',
    '0px 34px 68px rgba(74, 144, 226, 0.4)',
    '0px 36px 72px rgba(74, 144, 226, 0.42)',
    '0px 38px 76px rgba(74, 144, 226, 0.44)',
    '0px 40px 80px rgba(74, 144, 226, 0.46)',
    '0px 42px 84px rgba(74, 144, 226, 0.48)',
    '0px 44px 88px rgba(74, 144, 226, 0.5)',
    '0px 46px 92px rgba(74, 144, 226, 0.52)',
    '0px 48px 96px rgba(74, 144, 226, 0.54)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          borderRadius: 10,
          padding: '12px 28px',
          fontSize: '0.95rem',
          boxShadow: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        contained: {
          boxShadow: '0 4px 14px 0 rgba(74, 144, 226, 0.25)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(74, 144, 226, 0.35)',
            transform: 'translateY(-2px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #62b5f6 0%, #4A90E2 100%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #5CB85C 0%, #7ACC7A 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #7ACC7A 0%, #5CB85C 100%)',
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(74, 144, 226, 0.08)',
          border: '1px solid rgba(74, 144, 226, 0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        },
        elevation1: {
          boxShadow: '0 2px 8px rgba(74, 144, 226, 0.08)',
        },
        elevation2: {
          boxShadow: '0 4px 12px rgba(74, 144, 226, 0.1)',
        },
        elevation3: {
          boxShadow: '0 6px 16px rgba(74, 144, 226, 0.12)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(74, 144, 226, 0.08)',
          border: '1px solid rgba(74, 144, 226, 0.08)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 32px rgba(74, 144, 226, 0.16)',
            borderColor: 'rgba(74, 144, 226, 0.2)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 8,
          fontSize: '0.85rem',
        },
        filled: {
          boxShadow: '0 2px 8px rgba(74, 144, 226, 0.15)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 10,
            backgroundColor: '#FFFFFF',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.08)',
            },
            '&.Mui-focused': {
              boxShadow: '0 4px 16px rgba(74, 144, 226, 0.15)',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(74, 144, 226, 0.08)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid rgba(74, 144, 226, 0.12)',
          boxShadow: '4px 0 12px rgba(74, 144, 226, 0.05)',
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(74, 144, 226, 0.08)',
        },
        head: {
          fontWeight: 600,
          backgroundColor: 'rgba(74, 144, 226, 0.04)',
          color: '#2C3E50',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: 'rgba(74, 144, 226, 0.12)',
        },
      },
    },
  },
})
