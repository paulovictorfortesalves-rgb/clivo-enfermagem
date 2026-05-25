import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { sharedStyles, spacing, typography, useAppTheme, type AppThemeColors } from '../theme';

type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  const { colors } = useAppTheme();
  const styles = getStyles(colors);

  return (
    <View
      style={[
        sharedStyles.card,
        styles.wrapper,
        { backgroundColor: colors.card, borderColor: colors.border }
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: colors.primarySoft }]}>
        <Ionicons color={colors.primary} name="sparkles-outline" size={22} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
    </View>
  );
}

const getStyles = (colors: AppThemeColors) =>
  StyleSheet.create({
    message: {
      ...typography.body,
      color: colors.textSecondary,
      marginTop: 6
    },
    iconWrap: {
      alignItems: 'center',
      borderRadius: 18,
      height: 44,
      justifyContent: 'center',
      marginBottom: spacing.sm,
      width: 44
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
