import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#333333',
    background: '#ffffff',
    backgroundElement: '#efefef',
    backgroundSelected: '#d4d4d4',
    textSecondary: '#787878',
    primary: '#2185c5',
    primaryPressed: '#175d8a',
    border: '#d4d4d4',
    danger: '#a94442',
    success: '#3c763d',
  },
  dark: {
    text: '#ffffff',
    background: '#333333',
    backgroundElement: '#4a4a4a',
    backgroundSelected: '#5a5a5a',
    textSecondary: '#a6a6a6',
    primary: '#2185c5',
    primaryPressed: '#175d8a',
    border: '#787878',
    danger: '#a94442',
    success: '#3c763d',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radii = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999,
} as const;

export const DefaultCharterId = 1128;
