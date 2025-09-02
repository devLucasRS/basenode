import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2c3e50', // Azul escuro corporativo
      light: '#34495e',
      dark: '#1a252f',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#34495e', // Azul acinzentado
      light: '#5d6d7e',
      dark: '#2c3e50',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f8f9fa',
      paper: '#ffffff',
    },
    text: {
      primary: '#2c3e50',
      secondary: '#5d6d7e',
    },
    success: {
      main: '#27ae60',
      light: '#58d68d',
      dark: '#1e8449',
    },
    warning: {
      main: '#f39c12',
      light: '#f7dc6f',
      dark: '#d68910',
    },
    error: {
      main: '#e74c3c',
      light: '#ec7063',
      dark: '#c0392b',
    },
    info: {
      main: '#3498db',
      light: '#5dade2',
      dark: '#2980b9',
    },
    divider: '#ecf0f1',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 600,
      fontSize: '2.25rem',
      lineHeight: 1.2,
      color: '#2c3e50',
    },
    h2: {
      fontWeight: 600,
      fontSize: '1.875rem',
      lineHeight: 1.3,
      color: '#2c3e50',
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.4,
      color: '#2c3e50',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
      color: '#2c3e50',
    },
    h5: {
      fontWeight: 500,
      fontSize: '1.125rem',
      lineHeight: 1.5,
      color: '#2c3e50',
    },
    h6: {
      fontWeight: 500,
      fontSize: '1rem',
      lineHeight: 1.5,
      color: '#2c3e50',
    },
    body1: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: '#2c3e50',
    },
    body2: {
      fontSize: '0.8125rem',
      lineHeight: 1.6,
      color: '#5d6d7e',
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
      fontSize: '0.875rem',
      letterSpacing: '0.025em',
    },
    caption: {
      fontSize: '0.75rem',
      color: '#7f8c8d',
    },
  },
  shape: {
    borderRadius: 6,
  },
  shadows: [
    'none',
    '0px 1px 2px 0px rgba(0, 0, 0, 0.05)',
    '0px 1px 3px 0px rgba(0, 0, 0, 0.1), 0px 1px 2px 0px rgba(0, 0, 0, 0.06)',
    '0px 1px 5px 0px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.06)',
    '0px 2px 4px 0px rgba(0, 0, 0, 0.1), 0px 1px 5px 0px rgba(0, 0, 0, 0.06)',
    '0px 3px 6px 0px rgba(0, 0, 0, 0.1), 0px 2px 4px 0px rgba(0, 0, 0, 0.06)',
    '0px 4px 8px 0px rgba(0, 0, 0, 0.1), 0px 3px 6px 0px rgba(0, 0, 0, 0.06)',
    '0px 5px 10px 0px rgba(0, 0, 0, 0.1), 0px 4px 8px 0px rgba(0, 0, 0, 0.06)',
    '0px 6px 12px 0px rgba(0, 0, 0, 0.1), 0px 5px 10px 0px rgba(0, 0, 0, 0.06)',
    '0px 7px 14px 0px rgba(0, 0, 0, 0.1), 0px 6px 12px 0px rgba(0, 0, 0, 0.06)',
    '0px 8px 16px 0px rgba(0, 0, 0, 0.1), 0px 7px 14px 0px rgba(0, 0, 0, 0.06)',
    '0px 9px 18px 0px rgba(0, 0, 0, 0.1), 0px 8px 16px 0px rgba(0, 0, 0, 0.06)',
    '0px 10px 20px 0px rgba(0, 0, 0, 0.1), 0px 9px 18px 0px rgba(0, 0, 0, 0.06)',
    '0px 11px 22px 0px rgba(0, 0, 0, 0.1), 0px 10px 20px 0px rgba(0, 0, 0, 0.06)',
    '0px 12px 24px 0px rgba(0, 0, 0, 0.1), 0px 11px 22px 0px rgba(0, 0, 0, 0.06)',
    '0px 13px 26px 0px rgba(0, 0, 0, 0.1), 0px 12px 24px 0px rgba(0, 0, 0, 0.06)',
    '0px 14px 28px 0px rgba(0, 0, 0, 0.1), 0px 13px 26px 0px rgba(0, 0, 0, 0.06)',
    '0px 15px 30px 0px rgba(0, 0, 0, 0.1), 0px 14px 28px 0px rgba(0, 0, 0, 0.06)',
    '0px 16px 32px 0px rgba(0, 0, 0, 0.1), 0px 15px 30px 0px rgba(0, 0, 0, 0.06)',
    '0px 17px 34px 0px rgba(0, 0, 0, 0.1), 0px 16px 32px 0px rgba(0, 0, 0, 0.06)',
    '0px 18px 36px 0px rgba(0, 0, 0, 0.1), 0px 17px 34px 0px rgba(0, 0, 0, 0.06)',
    '0px 19px 38px 0px rgba(0, 0, 0, 0.1), 0px 18px 36px 0px rgba(0, 0, 0, 0.06)',
    '0px 20px 40px 0px rgba(0, 0, 0, 0.1), 0px 19px 38px 0px rgba(0, 0, 0, 0.06)',
    '0px 21px 42px 0px rgba(0, 0, 0, 0.1), 0px 20px 40px 0px rgba(0, 0, 0, 0.06)',
    '0px 22px 44px 0px rgba(0, 0, 0, 0.1), 0px 21px 42px 0px rgba(0, 0, 0, 0.06)',
    '0px 23px 46px 0px rgba(0, 0, 0, 0.1), 0px 22px 44px 0px rgba(0, 0, 0, 0.06)',
    '0px 24px 48px 0px rgba(0, 0, 0, 0.1), 0px 23px 46px 0px rgba(0, 0, 0, 0.06)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          textTransform: 'none',
          fontWeight: 500,
          boxShadow: 'none',
          padding: '8px 24px',
          fontSize: '0.875rem',
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          backgroundColor: '#2c3e50',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: '#1a252f',
            boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
          },
        },
        outlined: {
          borderColor: '#bdc3c7',
          color: '#2c3e50',
          '&:hover': {
            borderColor: '#2c3e50',
            backgroundColor: 'rgba(44, 62, 80, 0.04)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 0,
            backgroundColor: '#ffffff',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#bdc3c7',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#2c3e50',
              borderWidth: 2,
            },
          },
          '& .MuiInputLabel-root': {
            color: '#7f8c8d',
            '&.Mui-focused': {
              color: '#2c3e50',
            },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.08)',
          border: '1px solid #ecf0f1',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontSize: '0.875rem',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#2c3e50',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
          borderRadius: 0,
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#ffffff',
          borderRight: '1px solid #ecf0f1',
          borderRadius: 0,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 0,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
          border: '1px solid rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          '&:hover': {
            backgroundColor: 'rgba(44, 62, 80, 0.08)',
          },
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            backgroundColor: 'rgba(44, 62, 80, 0.08)',
            '&:hover': {
              backgroundColor: 'rgba(44, 62, 80, 0.12)',
            },
          },
        },
      },
    },
  },
});

export default theme;
