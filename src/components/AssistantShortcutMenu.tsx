import Ionicons from '@expo/vector-icons/Ionicons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '../theme';

export type AssistantShortcutType =
  | 'generate_evolution'
  | 'insert_patient_data'
  | 'show_quick_suggestions'
  | 'clear_chat'
  | 'copy_last_response';

type AssistantShortcutMenuProps = {
  onClose: () => void;
  onSelect: (type: AssistantShortcutType) => void;
  visible: boolean;
};

const shortcutOptions = [
  {
    description: 'Iniciar coleta estruturada para registro.',
    icon: 'document-text-outline' as const,
    label: 'Gerar evolução',
    type: 'generate_evolution' as const
  },
  {
    description: 'Informar dados clínicos sem identificação pessoal.',
    icon: 'clipboard-outline' as const,
    label: 'Inserir dados do paciente',
    type: 'insert_patient_data' as const
  },
  {
    description: 'Voltar aos chips de perguntas rápidas.',
    icon: 'sparkles-outline' as const,
    label: 'Ver sugestões rápidas',
    type: 'show_quick_suggestions' as const
  },
  {
    description: 'Apagar esta conversa após confirmação.',
    icon: 'trash-outline' as const,
    label: 'Limpar conversa',
    type: 'clear_chat' as const
  },
  {
    description: 'Copiar a última resposta da Airmedys.',
    icon: 'copy-outline' as const,
    label: 'Copiar última resposta',
    type: 'copy_last_response' as const
  }
];

export function AssistantShortcutMenu({
  onClose,
  onSelect,
  visible
}: AssistantShortcutMenuProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <Pressable onPress={onClose} style={styles.overlay}>
        <Pressable style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>Atalhos da Airmedys</Text>

          <View style={styles.options}>
            {shortcutOptions.map((option) => (
              <Pressable
                key={option.type}
                onPress={() => onSelect(option.type)}
                style={({ pressed }) => [
                  styles.option,
                  pressed && styles.optionPressed
                ]}
              >
                <View style={styles.iconFrame}>
                  <Ionicons color={colors.accentSoft} name={option.icon} size={18} />
                </View>

                <View style={styles.optionCopy}>
                  <Text style={styles.optionTitle}>{option.label}</Text>
                  <Text style={styles.optionDescription}>{option.description}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  handle: {
    alignSelf: 'center',
    backgroundColor: colors.borderStrong,
    borderRadius: 2,
    height: 4,
    marginBottom: spacing.sm,
    width: 44
  },
  iconFrame: {
    alignItems: 'center',
    backgroundColor: colors.accent + '16',
    borderColor: colors.accent + '44',
    borderRadius: 14,
    borderWidth: 1,
    height: 34,
    justifyContent: 'center',
    width: 34
  },
  option: {
    alignItems: 'center',
    backgroundColor: colors.elevated,
    borderColor: colors.border,
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 10
  },
  optionCopy: {
    flex: 1
  },
  optionDescription: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 1
  },
  optionPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }]
  },
  options: {
    gap: 8
  },
  optionTitle: {
    ...typography.caption,
    color: colors.text,
    fontSize: 13
  },
  overlay: {
    backgroundColor: colors.overlay,
    flex: 1,
    justifyContent: 'flex-end',
    padding: spacing.md
  },
  sheet: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    padding: spacing.md
  },
  title: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: spacing.md
  }
});
