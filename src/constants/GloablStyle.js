import { moderateScale, ms, s, vs } from 'react-native-size-matters';

export const Colors = {
  // Primary
  Primary: '#2260FF',
  Primary_Light: '#CAD6FF',

  // Backgrounds
  Background: '#FFFFFF',
  Input_Background: '#ECF1FF',

  // Text
  Black: '#000000',
  White: '#FFFFFF',
  Text_Primary: '#000000',
  Text_Secondary: '#809CFF',

  modalBackground: '#2260FF59',
  toggel: '#D9D9D9',
  activeTab: '#00278C',

  disable: '#A9BCFE',

  // snackBar
  sucess: '#2E7D32',
  error: '#D32F2F',
  warning: '#ED6C02',
};

export const FontSizes = {
  // Headings
  Heading_Large: moderateScale(48),
  Heading_Medium: moderateScale(24),

  // Body Text
  Body: moderateScale(20),
  medium: moderateScale(16),
  Small: moderateScale(14),
  Tiny: moderateScale(12),
};
export const fontWeights = {
  medium: 500,
  semibold: 600,
  bold: 700,
};

// Line heights (ms-based) — only values reused 3+ places across the project
export const LineHeights = {
  lg: ms(22),
};

// Horizontal spacing (ms-based)
export const Spacing = {
  xxs: ms(4),
  xs: ms(6),
  sm: ms(8),
  md: ms(10),
  lg: ms(12),
  xl: ms(15),
  xxl: ms(16),
  xxxl: ms(18),
  huge: ms(20),
  giant: ms(24),
  jumbo: ms(30),
};

// Vertical spacing (vs-based)
export const VerticalSpacing = {
  xxs: vs(2),
  xs: vs(4),
  sm: vs(6),
  md: vs(8),
  lg: vs(10),
  xl: vs(12),
  xxl: vs(15),
  xxxl: vs(20),
  huge: vs(30),
};

// Border radius (ms-based)
export const Radius = {
  xs: ms(14),
  sm: ms(16),
  md: ms(18),
  lg: ms(20),
  xl: ms(22),
  xxl: ms(24),
  xxxl: ms(25),
  huge: ms(28),
  giant: ms(30),
};

// Commonly reused icon sizes (preserved with their original scale functions)
export const CommonSizes = {
  Icon_12: { height: vs(12), width: s(12) },
  Icon_14: { height: vs(14), width: s(14) },
  Icon_16: { height: vs(16), width: s(16) },
  Icon_18: { height: vs(18), width: s(18) },
  Icon_20: { height: vs(20), width: s(20) },
  Icon_22: { height: vs(22), width: s(22) },
};
