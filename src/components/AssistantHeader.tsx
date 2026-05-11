import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

type AssistantHeaderProps = {
  onBack?: () => void;
  showBack?: boolean;
};

export function AssistantHeader({
  onBack,
  showBack = false
}: AssistantHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.identityRow}>
        {showBack ? (
          <Pressable
            accessibilityLabel="Voltar"
            hitSlop={8}
            onPress={onBack}
            style={styles.backButton}
          >
            <Ionicons color={colors.text} name="chevron-back" size={21} />
          </Pressable>
        ) : null}

        <View style={styles.avatar}>
          <Ionicons color={colors.accentSoft} name="sparkles-outline" size={20} />
        </View>

        <View style={styles.copy}>
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.86}
            numberOfLines={1}
            style={styles.title}
          >
            Assistente Clivo
          </Text>
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.9}
            numberOfLines={1}
            style={styles.subtitle}
          >
            Consulta educacional
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.accent + '77',
    borderRadius: 23,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    width: 46
  },
  backButton: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 34
  },
  container: {
    paddingTop: 4
  },
  copy: {
    flex: 1,
    flexShrink: 1,
    minWidth: 0
  },
  identityRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    minWidth: 0,
    width: '100%'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 1
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900'
  }
});
