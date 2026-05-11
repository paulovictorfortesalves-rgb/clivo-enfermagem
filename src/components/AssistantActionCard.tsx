import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

const preparedBlocks = [
  {
    icon: 'medical-outline' as const,
    label: 'Orientação'
  },
  {
    icon: 'list-outline' as const,
    label: 'Dados necessários'
  },
  {
    icon: 'warning-outline' as const,
    label: 'Sinais de alerta'
  },
  {
    icon: 'library-outline' as const,
    label: 'Fontes'
  }
];

const actions = [
  {
    icon: 'document-text-outline' as const,
    label: 'Gerar evolução'
  },
  {
    icon: 'open-outline' as const,
    label: 'Abrir conteúdo relacionado'
  }
];

export function AssistantActionCard() {
  return (
    <View style={styles.container}>
      <View style={styles.preparedCard}>
        <Text style={styles.preparedTitle}>Resposta profissional preparada</Text>
        <View style={styles.blockGrid}>
          {preparedBlocks.map((block) => (
            <View key={block.label} style={styles.blockPill}>
              <Ionicons color={colors.accent} name={block.icon} size={13} />
              <Text style={styles.blockText}>{block.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.actionsRow}>
        {actions.map((action) => (
          <Pressable key={action.label} style={styles.actionButton}>
            <Ionicons color={colors.primaryMuted} name={action.icon} size={14} />
            <Text style={styles.actionText}>{action.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8
  },
  actionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: spacing.sm
  },
  actionText: {
    ...typography.caption,
    color: colors.textSoft,
    fontSize: 12
  },
  blockGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8
  },
  blockPill: {
    alignItems: 'center',
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 5
  },
  blockText: {
    color: colors.textSoft,
    fontSize: 11,
    fontWeight: '700'
  },
  container: {
    marginTop: spacing.sm,
    maxWidth: 300
  },
  preparedCard: {
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    padding: spacing.sm
  },
  preparedTitle: {
    ...typography.caption,
    color: colors.accentSoft,
    fontSize: 11,
    textTransform: 'uppercase'
  }
});
