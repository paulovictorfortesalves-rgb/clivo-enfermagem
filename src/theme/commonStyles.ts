import { StyleSheet } from 'react-native';

import { colors } from './colors';
import { radius, spacing } from './spacing';
import { fontSize, fontWeight, lineHeight, typography } from './typography';

export const sharedStyles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md
  },
  cardElevated: {
    backgroundColor: colors.elevated,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.md
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    borderRadius: radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.borderStrong,
    borderRadius: radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  primaryButtonText: {
    ...typography.button,
    color: colors.background
  },
  secondaryButtonText: {
    ...typography.button,
    color: colors.text
  },
  inputFrame: {
    backgroundColor: colors.elevated,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    borderWidth: 1,
    minHeight: 58
  },
  inputText: {
    color: colors.text,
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
    color: colors.text
  },
  screenSubtitle: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.xs
  },
  eyebrow: {
    color: colors.accent,
    fontSize: fontSize.xs,
    fontWeight: fontWeight.black,
    letterSpacing: 0,
    lineHeight: lineHeight.sm,
    textTransform: 'uppercase'
  }
});
