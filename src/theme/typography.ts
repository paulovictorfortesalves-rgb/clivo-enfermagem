export const fontSize = {
  xs: 11,
  sm: 12,
  md: 14,
  base: 15,
  lg: 17,
  xl: 20,
  xxl: 28,
  display: 30
};

export const lineHeight = {
  sm: 17,
  md: 20,
  base: 21,
  lg: 24,
  xl: 28,
  xxl: 34
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
  black: '900' as const
};

export const typography = {
  screenTitle: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.black,
    lineHeight: lineHeight.xxl
  },
  brandTitle: {
    fontSize: fontSize.display,
    fontWeight: fontWeight.black,
    lineHeight: 36
  },
  sectionTitle: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.extraBold,
    lineHeight: lineHeight.xl
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.extraBold,
    lineHeight: lineHeight.lg
  },
  body: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    lineHeight: lineHeight.md
  },
  caption: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.bold,
    lineHeight: lineHeight.sm
  },
  button: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.extraBold,
    lineHeight: lineHeight.sm
  }
};
