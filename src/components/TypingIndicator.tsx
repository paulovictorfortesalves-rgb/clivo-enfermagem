import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';
import { AssistantAvatar } from './assistant/AssistantAvatar';

export function TypingIndicator() {
  return (
    <View style={styles.row}>
      <AssistantAvatar size={30} />
      <View style={styles.bubble}>
        <ActivityIndicator color={colors.accentSoft} size="small" />
        <Text style={styles.text}>Airmedys está analisando...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
    marginTop: spacing.xs
  },
  text: {
    ...typography.caption,
    color: colors.muted,
    fontSize: 12
  }
});
