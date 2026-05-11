import { Pressable, StyleSheet, TextInput, TextInputProps, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

import { colors, fontSize, radius, sharedStyles, spacing } from '../theme';

type SearchBarProps = TextInputProps & {
  compact?: boolean;
  onPressAssistant?: () => void;
};

export function SearchBar({ compact, onPressAssistant, style, ...props }: SearchBarProps) {
  return (
    <View style={[styles.wrapper, compact && styles.compact]}>
      <View style={styles.iconWrap}>
        <Ionicons color={colors.muted} name="search-outline" size={20} />
      </View>
      <TextInput
        {...props}
        placeholderTextColor={colors.muted}
        returnKeyType="search"
        style={[sharedStyles.inputText, styles.input, compact && styles.compactInput, style]}
      />
      {onPressAssistant ? (
        <Pressable
          accessibilityLabel="Assistente"
          hitSlop={4}
          onPress={onPressAssistant}
          style={styles.assistantButton}
        >
          <Ionicons color="#FFFFFF" name="sparkles" size={18} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  assistantButton: {
    alignItems: 'center',
    backgroundColor: colors.success,
    borderRadius: 18,
    height: 36,
    justifyContent: 'center',
    marginRight: spacing.sm,
    width: 36
  },
  compact: {
    minHeight: 50
  },
  compactInput: {
    fontSize: fontSize.base
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: spacing.md,
    width: 48
  },
  input: {
    flex: 1,
    paddingLeft: spacing.sm,
    paddingVertical: 0
  },
  wrapper: {
    alignItems: 'center',
    backgroundColor: '#11141A',
    borderColor: colors.borderStrong,
    borderRadius: 24,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 58
  }
});
