/**
 * Material UI Theme Configuration
 * Based on: docs/specification/05_UI_UX_Guidelines.md
 *
 * Primary:   Antique Gold   #B08C36
 * Secondary: Deep Burgundy  #5C1128
 * Font:      Cormorant Garamond (Google Fonts)
 * Spacing:   8px base unit
 */

import { createTheme } from '@mui/material/styles';

// ─── Shared design tokens ────────────────────────────────────────────────────

const BORDER_RADIUS = {
  button: 6,
  card: 6,
  input: 6,
  dialog: 8,
};

const TYPOGRAPHY_CONFIG = {
  fontFamily: 'Manrope, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  h1: { fontFamily: '"Cormorant Garamond", serif', fontSize: '3rem', fontWeight: 700, lineHeight: 1.02 },
  h2: { fontFamily: '"Cormorant Garamond", serif', fontSize: '2.25rem', fontWeight: 700, lineHeight: 1.06 },
  h3: { fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.1 },
  h4: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.2 },
  h5: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.25 },
  h6: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.35 },
  body1: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.75 },
  body2: { fontSize: '0.95rem', fontWeight: 400, lineHeight: 1.6 },
  caption: { fontFamily: 'Manrope, sans-serif', fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase' },
  button: { fontFamily: 'Manrope, sans-serif', fontSize: '0.95rem', fontWeight: 600, textTransform: 'none' },
};

// ─── Shared component overrides ──────────────────────────────────────────────

const getComponentOverrides = (mode) => ({
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: BORDER_RADIUS.button,
        padding: '10px 24px',
        fontWeight: 600,
        boxShadow: 'none',
        transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease, border-color 180ms ease, color 180ms ease',
        '&:hover': {
          boxShadow: '0 10px 30px rgba(176, 140, 54, 0.22)',
          transform: 'translateY(-1px) scale(1.01)',
        },
        '&:active': {
          transform: 'scale(0.96)',
        },
      },
      sizeSmall: { padding: '6px 16px', fontSize: '0.8125rem' },
      sizeLarge: { padding: '14px 32px', fontSize: '1rem' },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: BORDER_RADIUS.card,
        boxShadow: mode === 'light'
          ? '0px 12px 40px rgba(136, 96, 35, 0.12), 0px 6px 18px rgba(12, 7, 3, 0.18)'
          : '0px 14px 48px rgba(0,0,0,0.55)',
        border: mode === 'light' ? '1px solid rgba(176, 140, 54, 0.32)' : '1px solid rgba(176, 140, 54, 0.18)',
        backgroundColor: mode === 'light' ? 'rgba(255, 245, 225, 0.82)' : 'rgba(26, 17, 13, 0.92)',
        transition: 'transform 220ms ease, box-shadow 220ms ease, border-color 220ms ease, background-color 220ms ease',
        animation: 'cardFloatIn 0.95s ease-out',
        '&:hover': {
          transform: 'translateY(-5px) scale(1.008)',
          boxShadow: mode === 'light'
            ? '0px 22px 55px rgba(136, 96, 35, 0.18)'
            : '0px 22px 55px rgba(0,0,0,0.65)',
          borderColor: '#B08C36',
        },
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: BORDER_RADIUS.card,
        transition: 'transform 240ms ease, box-shadow 240ms ease, background-color 240ms ease',
      },
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: {
        transition: 'transform 180ms ease, background-color 180ms ease, color 180ms ease',
        '&:hover': {
          transform: 'scale(1.01)',
          backgroundColor: mode === 'light' ? 'rgba(176, 140, 54, 0.08)' : 'rgba(176, 140, 54, 0.12)',
          color: mode === 'light' ? '#1A110D' : '#F8F1E5',
        },
        '&.Mui-selected': {
          backgroundColor: mode === 'light' ? 'rgba(176, 140, 54, 0.14)' : 'rgba(176, 140, 54, 0.22)',
        },
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: BORDER_RADIUS.input,
          minHeight: 48,
          transition: 'border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease',
          '&:hover fieldset': {
            borderColor: mode === 'light' ? '#D4AF37' : '#ECD29A',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#D4AF37',
            boxShadow: mode === 'light' ? '0 0 0 4px rgba(212, 175, 55, 0.12)' : '0 0 0 4px rgba(212, 175, 55, 0.16)',
          },
        },
      },
    },
  },
  MuiAppBar: {
    styleOverrides: {
      root: {
        // Force full-width flat header — must NOT inherit card border-radius
        borderRadius: 0,
        margin: 0,
        left: 0,
        right: 0,
        width: '100%',
        maxWidth: '100%',
      },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: BORDER_RADIUS.input,
          minHeight: 48,
        },
      },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: BORDER_RADIUS.dialog,
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 8, fontWeight: 500 },
    },
  },
  MuiCssBaseline: {
    styleOverrides: `
      *, *::before, *::after { box-sizing: border-box; }
      body { font-family: "Cormorant Garamond", serif; }
    `,
  },
});

// ─── Light Theme ─────────────────────────────────────────────────────────────

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6E2831', // oxblood accent
      light: '#8A3B44',
      dark: '#4A1519',
      contrastText: '#F3EFE6',
    },
    secondary: {
      main: '#77735B', // muted olive
      light: '#9C987F',
      dark: '#5A5746',
      contrastText: '#171717',
    },
    background: {
      default: '#F3EFE6',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#171717',
      secondary: '#77735B',
      disabled: '#A69E92',
    },
    success: { main: '#22C55E', light: '#4ADE80', dark: '#16A34A' },
    warning: { main: '#B08C36', light: '#D4B464', dark: '#8A6F1F' },
    error: { main: '#6E2831', light: '#8A3B44', dark: '#4A1519' },
    info: { main: '#77735B', light: '#9C987F', dark: '#5A5746' },
    divider: '#D6CFC2',
  },
  typography: TYPOGRAPHY_CONFIG,
  spacing: 8,
  shape: { borderRadius: BORDER_RADIUS.card },
  components: getComponentOverrides('light'),
});

// ─── Dark Theme (structure prepared — implementation in future module) ────────

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#6E2831',
      light: '#8A3B44',
      dark: '#4A1519',
      contrastText: '#F3EFE6',
    },
    secondary: {
      main: '#5A5A4A',
      light: '#7B7B6C',
      dark: '#393934',
      contrastText: '#F3EFE6',
    },
    background: {
      default: '#0F0D0C',
      paper: '#14100F',
    },
    text: {
      primary: '#F3EFE6',
      secondary: '#B5A48B',
      disabled: '#7A6A55',
    },
    success: { main: '#22C55E', light: '#4ADE80', dark: '#16A34A' },
    warning: { main: '#B08C36', light: '#D4B464', dark: '#8A6F1F' },
    error: { main: '#6E2831', light: '#8A3B44', dark: '#4A1519' },
    info: { main: '#7B745F', light: '#A29C86', dark: '#5A5543' },
    divider: 'rgba(214,207,194,0.35)',
  },
  typography: TYPOGRAPHY_CONFIG,
  spacing: 8,
  shape: { borderRadius: BORDER_RADIUS.card },
  components: getComponentOverrides('dark'),
});
