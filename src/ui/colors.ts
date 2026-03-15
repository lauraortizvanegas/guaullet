const colors = {
  accent: '#7e22ce',
  background: '#fff',
  muted: '#ededed',
  text: '#111',
  // Vetory theme
  primary: '#13ec13',
  backgroundLight: '#f6f8f6',
  backgroundDark: '#102210',
  slate: {
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  blue: { 400: '#60a5fa', 600: '#2563eb' },
  orange: { 400: '#fb923c', 600: '#ea580c' },
  red: { 500: '#ef4444' },
};

export type ColorName = keyof typeof colors;

export default colors;
