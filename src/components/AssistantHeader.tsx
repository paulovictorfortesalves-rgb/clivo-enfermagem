import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius } from '../theme';
import { AssistantAvatar } from './assistant/AssistantAvatar';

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

        <AssistantAvatar borderColor={colors.border} size={52} />

        <View style={styles.copy}>
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.86}
            numberOfLines={1}
            style={styles.title}
          >
            Airmedys
          </Text>
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.9}
            numberOfLines={1}
            style={styles.subtitle}
          >
            Assistente educacional de enfermagem
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    gap: 10,
    minWidth: 0,
    width: '100%'
  },
  subtitle: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 1
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900'
  }
});
