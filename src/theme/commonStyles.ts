import { StyleSheet } from 'react-native';

import { spacing } from './spacing';
import { fontSize, fontWeight, lineHeight, typography } from './typography';
import { lightColors, lightShadow } from './lightTheme';

export const sharedStyles = StyleSheet.create({
  card: {
    backgroundColor: lightColors.card,
    borderColor: lightColors.border,
    borderRadius: 18,
    borderWidth: 1,
    padding: spacing.md,
    ...lightShadow
  },
  cardElevated: {
    backgroundColor: lightColors.card,
    borderColor: lightColors.border,
    borderRadius: 20,
    borderWidth: 1,
    padding: spacing.md,
    ...lightShadow
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: lightColors.teal,
    borderColor: lightColors.teal,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderColor: lightColors.border,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  primaryButtonText: {
    ...typography.button,
    color: '#FFFFFF'
  },
  secondaryButtonText: {
    ...typography.button,
    color: lightColors.text
  },
  inputFrame: {
    backgroundColor: lightColors.card,
    borderColor: lightColors.border,
    borderRadius: 18,
    borderWidth: 1,
    minHeight: 58
  },
  inputText: {
    color: lightColors.text,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    paddingHorizontal: spacing.md
  },
  screenHeader: {
    marginBottom: spacing.lg,
    marginTop: spacing.sm
  },
  screenTitle: {
    ...typography.screenTitle,
    color: lightColors.text
  },
  screenSubtitle: {
    ...typography.body,
    color: lightColors.textSoft,
    marginTop: spacing.xs
  },
  eyebrow: {
    color: lightColors.teal,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.black,
    letterSpacing: 0,
    lineHeight: lineHeight.sm,
    textTransform: 'uppercase'
  }
});
