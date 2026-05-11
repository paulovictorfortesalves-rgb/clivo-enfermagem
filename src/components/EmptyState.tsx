import { StyleSheet, Text, View } from 'react-native';

import { colors, sharedStyles, spacing, typography } from '../theme';

type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <View style={[sharedStyles.card, styles.wrapper]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  message: {
    ...typography.body,
    color: colors.muted,
    marginTop: 6
  },
  title: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 16
  },
  wrapper: {
    padding: spacing.md
  }
});
