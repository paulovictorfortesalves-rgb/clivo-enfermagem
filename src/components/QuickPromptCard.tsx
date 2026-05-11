import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

type QuickPromptCardProps = {
  label: string;
  onPress: (prompt: string) => void;
};

export function QuickPromptCard({ label, onPress }: QuickPromptCardProps) {
  return (
    <Pressable
      onPress={() => onPress(label)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.subtle,
    borderColor: colors.borderStrong,
    borderRadius: radius.sm,
    borderWidth: 1,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  label: {
    ...typography.caption,
    color: colors.text,
    fontSize: 13
  },
  pressed: {
    opacity: 0.82
  }
});
