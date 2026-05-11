import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

type QuickSuggestionChipsProps = {
  onPress: (prompt: string) => void;
  suggestions: string[];
};

export function QuickSuggestionChips({
  onPress,
  suggestions
}: QuickSuggestionChipsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Sugestões rápidas</Text>
        <Ionicons color={colors.mutedStrong} name="chevron-forward" size={14} />
      </View>

      <ScrollView
        horizontal
        keyboardShouldPersistTaps="handled"
        showsHorizontalScrollIndicator={false}
        style={styles.scroller}
      >
        {suggestions.map((suggestion, index) => {
          return (
            <Pressable
              key={suggestion}
              onPress={() => onPress(suggestion)}
              style={({ pressed }) => [
                styles.chip,
                pressed && styles.pressed
              ]}
            >
              {index === 0 ? (
                <Ionicons color={colors.primaryMuted} name="sparkles-outline" size={12} />
              ) : null}
              <Text style={styles.chipText}>{suggestion}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    marginRight: 8,
    paddingHorizontal: 9,
    paddingVertical: 6
  },
  chipText: {
    ...typography.caption,
    color: colors.textSoft,
    fontSize: 13,
    lineHeight: 16
  },
  container: {
    marginTop: spacing.sm
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 3,
    marginBottom: 6
  },
  label: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase'
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }]
  },
  scroller: {
    marginHorizontal: -spacing.md,
    paddingHorizontal: spacing.md
  }
});
