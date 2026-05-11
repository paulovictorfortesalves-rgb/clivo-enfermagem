import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

type ChatInputBarProps = {
  disabled?: boolean;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  value: string;
};

export function ChatInputBar({
  disabled = false,
  onChangeText,
  onSubmit,
  value
}: ChatInputBarProps) {
  const canSend = value.trim().length > 0 && !disabled;

  return (
    <View style={styles.container}>
      <Pressable accessibilityLabel="Atalhos" hitSlop={8} style={styles.shortcutButton}>
        <Ionicons color={colors.accentSoft} name="add" size={19} />
      </Pressable>

      <TextInput
        multiline
        onChangeText={onChangeText}
        placeholder="Pergunte sobre evolução, escala ou cálculo..."
        placeholderTextColor={colors.muted}
        style={styles.input}
        value={value}
      />

      <Pressable
        accessibilityLabel="Enviar pergunta"
        disabled={!canSend}
        onPress={onSubmit}
        style={({ pressed }) => [
          styles.sendButton,
          !canSend && styles.sendButtonDisabled,
          pressed && canSend && styles.sendButtonPressed
        ]}
      >
        <Ionicons color={colors.text} name="send" size={17} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    minHeight: 62,
    paddingHorizontal: 8,
    paddingVertical: 6
  },
  input: {
    ...typography.body,
    color: colors.text,
    flex: 1,
    fontSize: 14,
    lineHeight: 19,
    maxHeight: 76,
    minHeight: 36,
    paddingHorizontal: 2,
    paddingVertical: 8
  },
  sendButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: 21,
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  sendButtonDisabled: {
    backgroundColor: colors.subtle,
    opacity: 0.65
  },
  sendButtonPressed: {
    opacity: 0.84,
    transform: [{ scale: 0.97 }]
  },
  shortcutButton: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.borderStrong,
    borderRadius: 16,
    borderWidth: 1,
    height: 32,
    justifyContent: 'center',
    marginBottom: 2,
    width: 32
  }
});
