import { StyleSheet, Text, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { colors, spacing, typography } from '../theme';

type SectionHeaderProps = {
  title: string;
  caption?: string;
};

export function SectionHeader({ title, caption }: SectionHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.titleRow}>
        <Ionicons color={colors.accent} name="star" size={18} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  caption: {
    ...typography.body,
    color: colors.muted,
    fontSize: 13,
    marginTop: 4
  },
  title: {
    ...typography.sectionTitle,
    color: colors.text,
    fontSize: 19
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm
  },
  wrapper: {
    marginBottom: spacing.md,
    marginTop: spacing.xl
  }
});
