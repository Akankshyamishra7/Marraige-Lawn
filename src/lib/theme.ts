// Modern Light Blue Theme Configuration
export const colors = {
  // Primary Colors
  primary: '#38BDF8',        // Light Blue
  primaryDark: '#0284C7',    // Darker blue for hover
  primaryLight: '#7DD3FC',   // Lighter blue

  // Secondary
  secondary: '#0F172A',      // Dark slate
  secondaryLight: '#1E293B', // Lighter slate

  // Background
  background: '#F8FAFC',     // Light background
  backgroundSecondary: '#F1F5F9', // Slightly darker background

  // Surface/Cards
  surface: '#FFFFFF',        // Pure white for cards
  surfaceHover: '#F8FAFC',   // Light surface on hover

  // Text
  textPrimary: '#0F172A',    // Dark text
  textSecondary: '#64748B',  // Secondary gray text
  textTertiary: '#94A3B8',   // Tertiary gray text

  // Borders
  border: '#E2E8F0',         // Light border
  borderLight: '#F1F5F9',    // Very light border

  // Status Colors
  success: '#22C55E',
  successLight: '#DCFCE7',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',

  // Shadows
  shadowSmall: 'rgba(15, 23, 42, 0.08)',
  shadowMedium: 'rgba(15, 23, 42, 0.12)',
  shadowLarge: 'rgba(15, 23, 42, 0.16)',

  // Gradients
  gradientPrimary: 'linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)',
  gradientSecondary: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
  gradientAccent: 'linear-gradient(135deg, #38BDF8 0%, #06B6D4 100%)',
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  xxl: '32px',
  xxxl: '48px',
};

export const borderRadius = {
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  xxl: '20px',
  full: '9999px',
};

export const shadows = {
  xs: `0 1px 2px 0 ${colors.shadowSmall}`,
  sm: `0 2px 4px 0 ${colors.shadowSmall}`,
  md: `0 4px 8px 0 ${colors.shadowMedium}`,
  lg: `0 8px 16px 0 ${colors.shadowMedium}`,
  xl: `0 12px 24px 0 ${colors.shadowLarge}`,
  xxl: `0 16px 48px 0 ${colors.shadowLarge}`,
  glow: `0 0 24px ${colors.primary}40`,
};

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
  slowest: '500ms cubic-bezier(0.4, 0, 0.2, 1)',
};
