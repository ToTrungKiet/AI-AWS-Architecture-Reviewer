/**
 * Material UI Theme Configuration
 * Based on: docs/specification/05_UI_UX_Guidelines.md
 *
 * Primary:   AWS Orange   #FF9900
 * Secondary: AWS Navy     #232F3E
 * Font:      Inter (Google Fonts)
 * Spacing:   8px base unit
 */

import { createTheme } from '@mui/material/styles';

// ─── Shared design tokens ────────────────────────────────────────────────────

const BORDER_RADIUS = {
  button: 12,
  card: 16,
  input: 12,
  dialog: 20,
};

const TYPOGRAPHY_CONFIG = {
  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  h1: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 },       // 32px
  h2: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 },     // 24px
  h3: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.4 },    // 20px
  h4: { fontSize: '1.125rem', fontWeight: 600, lineHeight: 1.4 },   // 18px
  h5: { fontSize: '1rem', fontWeight: 600, lineHeight: 1.5 },       // 16px
  h6: { fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.5 },   // 14px
  body1: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.6 },    // 16px
  body2: { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.6 },// 14px
  caption: { fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.5 },// 12px
  button: { fontSize: '0.875rem', fontWeight: 600, textTransform: 'none' },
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
        '&:hover': { boxShadow: 'none' },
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
          ? '0px 1px 3px rgba(0,0,0,0.06), 0px 1px 2px rgba(0,0,0,0.04)'
          : '0px 1px 3px rgba(0,0,0,0.3)',
        border: mode === 'light' ? '1px solid #E2E8F0' : '1px solid #334155',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        borderRadius: BORDER_RADIUS.card,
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
      body { font-family: "Inter", sans-serif; }
    `,
  },
});

// ─── Light Theme ─────────────────────────────────────────────────────────────

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#FF9900',
      light: '#FFB74D',
      dark: '#E88500',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#232F3E',
      light: '#37475A',
      dark: '#16202D',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#64748B',
      disabled: '#94A3B8',
    },
    success: { main: '#22C55E', light: '#4ADE80', dark: '#16A34A' },
    warning: { main: '#F59E0B', light: '#FCD34D', dark: '#D97706' },
    error: { main: '#EF4444', light: '#F87171', dark: '#DC2626' },
    info: { main: '#3B82F6', light: '#60A5FA', dark: '#2563EB' },
    divider: '#E2E8F0',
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
      main: '#FF9900',
      light: '#FFB74D',
      dark: '#E88500',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#37475A',
      light: '#4A5C70',
      dark: '#232F3E',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#0F172A',
      paper: '#1E293B',
    },
    text: {
      primary: '#F8FAFC',
      secondary: '#94A3B8',
      disabled: '#64748B',
    },
    success: { main: '#22C55E', light: '#4ADE80', dark: '#16A34A' },
    warning: { main: '#F59E0B', light: '#FCD34D', dark: '#D97706' },
    error: { main: '#EF4444', light: '#F87171', dark: '#DC2626' },
    info: { main: '#3B82F6', light: '#60A5FA', dark: '#2563EB' },
    divider: '#334155',
  },
  typography: TYPOGRAPHY_CONFIG,
  spacing: 8,
  shape: { borderRadius: BORDER_RADIUS.card },
  components: getComponentOverrides('dark'),
});
