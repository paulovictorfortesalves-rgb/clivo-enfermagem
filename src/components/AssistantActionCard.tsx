import { useState } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

export type AssistantProfessionalSectionKey =
  | 'orientation'
  | 'requiredData'
  | 'redFlags'
  | 'sources';

export type AssistantProfessionalSections = Partial<
  Record<AssistantProfessionalSectionKey, string[]>
>;

type AssistantActionCardProps = {
  canGenerateEvolution?: boolean;
  onGenerateEvolution?: () => void;
  sections: AssistantProfessionalSections;
};

const preparedBlocks = [
  {
    icon: 'medical-outline' as const,
    key: 'orientation' as const,
    label: 'Orientação'
  },
  {
    icon: 'list-outline' as const,
    key: 'requiredData' as const,
    label: 'Dados necessários'
  },
  {
    icon: 'warning-outline' as const,
    key: 'redFlags' as const,
    label: 'Sinais de alerta'
  },
  {
    icon: 'library-outline' as const,
    key: 'sources' as const,
    label: 'Fontes'
  }
];

const sectionTitles: Record<AssistantProfessionalSectionKey, string> = {
  orientation: 'Orientação',
  redFlags: 'Sinais de alerta',
  requiredData: 'Dados necessários',
  sources: 'Fontes'
};

const sourceFallback =
  'Fonte específica ainda não cadastrada nesta resposta. Use como orientação educacional e siga o protocolo institucional.';

export function AssistantActionCard({
  canGenerateEvolution = false,
  onGenerateEvolution,
  sections
}: AssistantActionCardProps) {
  const [activeSection, setActiveSection] =
    useState<AssistantProfessionalSectionKey | null>(null);
  const activeItems = activeSection ? getSectionItems(sections, activeSection) : [];

  return (
    <View style={styles.container}>
      <View style={styles.preparedCard}>
        <Text style={styles.preparedTitle}>Resposta profissional preparada</Text>
        <View style={styles.blockGrid}>
          {preparedBlocks.map((block) => {
            const isActive = activeSection === block.key;

            return (
              <Pressable
                key={block.key}
                onPress={() => setActiveSection(isActive ? null : block.key)}
                style={[styles.blockPill, isActive && styles.blockPillActive]}
              >
                <Ionicons
                  color={isActive ? colors.accentSoft : colors.accent}
                  name={block.icon}
                  size={13}
                />
                <Text style={[styles.blockText, isActive && styles.blockTextActive]}>
                  {block.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {activeSection ? (
        <View style={styles.expandedBlock}>
          <Text style={styles.expandedTitle}>{sectionTitles[activeSection]}</Text>
          {activeItems.map((item) => (
            <View key={item} style={styles.expandedLine}>
              <View style={styles.bullet} />
              <Text style={styles.expandedText}>{item}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {canGenerateEvolution ? (
        <View style={styles.actionsRow}>
          <Pressable onPress={onGenerateEvolution} style={styles.actionButton}>
            <Ionicons color={colors.primaryMuted} name="document-text-outline" size={14} />
            <Text style={styles.actionText}>Gerar evolução</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function getSectionItems(
  sections: AssistantProfessionalSections,
  key: AssistantProfessionalSectionKey
) {
  if (key === 'sources') {
    return sections.sources && sections.sources.length > 0
      ? sections.sources
      : [sourceFallback];
  }

  return sections[key] && sections[key]!.length > 0
    ? sections[key]!
    : ['Seção preparada para respostas estruturadas da Airmedys.'];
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
  blockPillActive: {
    backgroundColor: colors.accent + '18',
    borderColor: colors.accent + '77'
  },
  blockText: {
    color: colors.textSoft,
    fontSize: 11,
    fontWeight: '700'
  },
  blockTextActive: {
    color: colors.text
  },
  bullet: {
    backgroundColor: colors.accent,
    borderRadius: 3,
    height: 5,
    marginTop: 8,
    width: 5
  },
  container: {
    marginTop: spacing.sm,
    maxWidth: 320
  },
  expandedBlock: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    gap: 7,
    marginTop: spacing.sm,
    padding: spacing.sm
  },
  expandedLine: {
    flexDirection: 'row',
    gap: 8
  },
  expandedText: {
    color: colors.text,
    flex: 1,
    fontSize: 14,
    lineHeight: 21
  },
  expandedTitle: {
    ...typography.caption,
    color: colors.accent,
    fontSize: 12,
    textTransform: 'uppercase'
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
