import { Platform } from 'react-native';

const fonts = {
  body: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }),
  heading: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto-Medium',
    default: 'System',
  }),
};

const theme = {
  colors: {
    primary: '#FFD700',
    secondary: '#1A5632',
    accent: '#1B1B4B',
    background: '#F6EFE2',
    surface: '#FFF8EC',
    border: '#E3D4BB',
    text: '#3E2723',
    muted: '#7A675E',
    success: '#1A5632',
    danger: '#B23B32',
    white: '#FFFFFF',
  },
  fonts,
  fontSizes: {
    small: 12,
    medium: 16,
    large: 20,
    xlarge: 26,
  },
  spacing: {
    small: 8,
    medium: 16,
    large: 24,
  },
  radii: {
    small: 10,
    medium: 18,
  },
};

export default theme;
