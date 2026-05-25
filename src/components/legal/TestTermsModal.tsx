import { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  TERMO_TESTE_TEXT,
  TERMO_TESTE_TITLE,
  TERMO_TESTE_VERSION
} from '../../legal/termoTeste';
import { spacing, typography, useAppTheme, type AppThemeColors } from '../../theme';
import { lightShadow, darkShadow } from '../../theme/lightTheme';

type TestTermsModalProps = {
  onAccept: () => Promise<void> | void;
  visible: boolean;
};

export function TestTermsModal({ onAccept, visible }: TestTermsModalProps) {
  const { colors, isDark } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [accepted, setAccepted] = useState(false);
  const [saving, setSaving] = useState(false);

  const styles = getStyles(colors, isDark);

  async function handleAccept() {
    if (!accepted || saving) {
      return;
    }

    setSaving(true);
    try {
      await onAccept();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={[styles.overlay, { paddingBottom: insets.bottom + 18 }]}>
        <View style={styles.panel}>
          <View style={styles.header}>
            <View style={styles.iconBox}>
              <Ionicons color={colors.teal} name="shield-checkmark-outline" size={24} />
            </View>
            <View style={styles.headerCopy}>
              <Text style={styles.title}>{TERMO_TESTE_TITLE}</Text>
              <Text style={styles.version}>Versão {TERMO_TESTE_VERSION}</Text>
            </View>
          </View>

          <ScrollView
            contentContainerStyle={styles.termContent}
            showsVerticalScrollIndicator={false}
            style={styles.termBox}
          >
            <Text style={styles.termText}>{TERMO_TESTE_TEXT.trim()}</Text>
          </ScrollView>

          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: accepted }}
            onPress={() => setAccepted((current) => !current)}
            style={styles.acceptRow}
          >
            <View style={[styles.checkbox, accepted && styles.checkboxChecked]}>
              {accepted ? <Ionicons color="#FFFFFF" name="checkmark" size={17} /> : null}
            </View>
            <Text style={styles.acceptText}>
              Li e aceito o Termo de Teste e Uso Limitado.
            </Text>
          </Pressable>

          <Pressable
            disabled={!accepted || saving}
            onPress={handleAccept}
            style={[
              styles.acceptButton,
              (!accepted || saving) && styles.acceptButtonDisabled
            ]}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.acceptButtonText}>Aceitar e continuar</Text>
            )}
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const getStyles = (colors: AppThemeColors, isDark: boolean) =>
  StyleSheet.create({
    acceptButton: {
      alignItems: 'center',
      backgroundColor: colors.teal,
      borderRadius: 16,
      justifyContent: 'center',
      minHeight: 48,
      paddingHorizontal: 16,
      paddingVertical: 13
    },
    acceptButtonDisabled: {
      opacity: 0.45
    },
    acceptButtonText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '900'
    },
    acceptRow: {
      alignItems: 'flex-start',
      flexDirection: 'row',
      gap: 10,
      marginTop: 14,
      paddingVertical: 4
    },
    acceptText: {
      color: colors.text,
      flex: 1,
      fontSize: 14,
      fontWeight: '700',
      lineHeight: 20
    },
    checkbox: {
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 8,
      borderWidth: 1.5,
      height: 25,
      justifyContent: 'center',
      marginTop: 1,
      width: 25
    },
    checkboxChecked: {
      backgroundColor: colors.teal,
      borderColor: colors.teal
    },
    header: {
      alignItems: 'center',
      flexDirection: 'row',
      gap: 12,
      marginBottom: spacing.md
    },
    headerCopy: {
      flex: 1
    },
    iconBox: {
      alignItems: 'center',
      backgroundColor: isDark ? 'rgba(20, 184, 166, 0.14)' : '#DDF8EF',
      borderRadius: 15,
      height: 50,
      justifyContent: 'center',
      width: 50
    },
    overlay: {
      backgroundColor: colors.overlay,
      flex: 1,
      justifyContent: 'center',
      paddingHorizontal: 18,
      paddingTop: 18
    },
    panel: {
      ...(isDark ? darkShadow : lightShadow),
      backgroundColor: colors.card,
      borderColor: colors.border,
      borderRadius: 24,
      borderWidth: 1,
      maxHeight: '90%',
      padding: 16
    },
    termBox: {
      backgroundColor: colors.background,
      borderColor: colors.border,
      borderRadius: 18,
      borderWidth: 1,
      maxHeight: 360
    },
    termContent: {
      padding: 14
    },
    termText: {
      ...typography.body,
      color: colors.text,
      fontSize: 13,
      lineHeight: 20
    },
    title: {
      color: colors.text,
      fontSize: 20,
      fontWeight: '900',
      lineHeight: 25
    },
    version: {
      color: colors.textSecondary,
      fontSize: 12,
      fontWeight: '700',
      marginTop: 2
    }
  });
