import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

export function EducationalNotice() {
  return (
    <View style={styles.container}>
      <View style={styles.iconFrame}>
        <Ionicons color={colors.accentSoft} name="information-circle-outline" size={17} />
      </View>
      <Text style={styles.text}>
        Conteúdo educacional. Não substitui protocolo institucional ou avaliação
        profissional.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    paddingHorizontal: 9,
    paddingVertical: 7
  },
  iconFrame: {
    alignItems: 'center',
    backgroundColor: colors.accent + '14',
    borderColor: colors.accent + '44',
    borderRadius: 9,
    borderWidth: 1,
    height: 22,
    justifyContent: 'center',
    marginTop: 1,
    width: 22
  },
  text: {
    ...typography.body,
    color: colors.textSoft,
    flex: 1,
    fontSize: 10.8,
    lineHeight: 15
  }
});
