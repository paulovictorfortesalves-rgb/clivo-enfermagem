import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { spacing, typography, useAppTheme, type AppThemeColors } from '../theme';

type SectionHeaderProps = {
  title: string;
  caption?: string;
};

export function SectionHeader({ title, caption }: SectionHeaderProps) {
  const { colors } = useAppTheme();
  const styles = getStyles(colors);

  return (
    <View style={styles.wrapper}>
      <View style={styles.titleRow}>
        <Ionicons color={colors.primary} name="sparkles-outline" size={18} />
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      </View>
      {caption ? (
        <Text style={[styles.caption, { color: colors.textSecondary }]}>
          {caption}
        </Text>
      ) : null}
    </View>
  );
}

const getStyles = (colors: AppThemeColors) => StyleSheet.create({
  caption: {
    ...typography.body,
    color: colors.textSecondary,
    fontSize: 14,
    marginTop: 4
  },
  title: {
    ...typography.sectionTitle,
    color: colors.text,
    fontSize: 22
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm
  },
  wrapper: {
    marginBottom: spacing.md,
    marginTop: spacing.lg
  }
});

