import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  DEFAULT_GEMINI_MODEL,
  GeminiSettings,
  clearGeminiApiKey,
  getGeminiSettings,
  saveGeminiSettings
} from '../services/gemini/geminiSettings';
import { testGeminiConnection } from '../services/gemini/geminiService';
import { colors, radius, spacing, typography } from '../theme';

const modelSuggestions = [
  'gemini-3.1-flash-lite',
  'gemini-3-flash-preview',
  'gemini-2.5-flash'
];

const connectionErrorMessage =
  'Não foi possível conectar. Verifique a chave, modelo ou conexão com a internet.';

export function AiSettingsScreen() {
  const [settings, setSettings] = useState<GeminiSettings>({
    geminiApiKey: '',
    geminiEnabled: false,
    geminiModel: DEFAULT_GEMINI_MODEL
  });
  const [showApiKey, setShowApiKey] = useState(false);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState<'success' | 'error' | 'info'>('info');

  useEffect(() => {
    getGeminiSettings()
      .then((storedSettings) => {
        setSettings(storedSettings);
      })
      .finally(() => setLoading(false));
  }, []);

  const persistSettings = useCallback(async (nextSettings: GeminiSettings) => {
    setSettings(nextSettings);
    await saveGeminiSettings(nextSettings);
  }, []);

  async function handleToggleGemini(enabled: boolean) {
    setStatusMessage('');
    await persistSettings({
      ...settings,
      geminiEnabled: enabled
    });
  }

  function updateApiKey(apiKey: string) {
    setStatusMessage('');
    setSettings((currentSettings) => ({
      ...currentSettings,
      geminiApiKey: apiKey
    }));
  }

  function updateModel(model: string) {
    setStatusMessage('');
    setSettings((currentSettings) => ({
      ...currentSettings,
      geminiModel: model
    }));
  }

  async function saveCurrentSettings() {
    const nextSettings = normalizeSettings(settings);
    await persistSettings(nextSettings);
    return nextSettings;
  }

  async function handleClearApiKey() {
    const nextSettings = {
      ...settings,
      geminiApiKey: ''
    };

    setShowApiKey(false);
    setStatusMessage('');
    setSettings(nextSettings);
    await clearGeminiApiKey();
    await saveGeminiSettings(nextSettings);
  }

  async function selectModel(model: string) {
    await persistSettings({
      ...settings,
      geminiModel: model
    });
  }

  async function handleTestConnection() {
    setTesting(true);
    setStatusMessage('');

    try {
      const currentSettings = await saveCurrentSettings();
      await testGeminiConnection(currentSettings);
      setStatusTone('success');
      setStatusMessage('Gemini conectado com sucesso.');
    } catch {
      setStatusTone('error');
      setStatusMessage(connectionErrorMessage);
    } finally {
      setTesting(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.loadingState}>
          <ActivityIndicator color={colors.accentSoft} />
          <Text style={styles.loadingText}>Carregando configurações...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons color={colors.accentSoft} name="sparkles-outline" size={22} />
          </View>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>Configurações de IA</Text>
            <Text style={styles.subtitle}>Gerencie o uso experimental do Gemini.</Text>
          </View>
        </View>

        <View style={styles.warningCard}>
          <Ionicons color={colors.accentSoft} name="warning-outline" size={18} />
          <Text style={styles.warningText}>
            Uso experimental. Não publique o app com chave de API exposta. Para
            produção, use backend/proxy seguro.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchCopy}>
              <Text style={styles.cardTitle}>Usar Gemini no Assistente</Text>
              <Text style={styles.cardDescription}>
                Quando desligado, o Assistente Clivo continua usando o motor local.
              </Text>
            </View>
            <Switch
              onValueChange={handleToggleGemini}
              thumbColor={settings.geminiEnabled ? colors.text : colors.mutedStrong}
              trackColor={{
                false: colors.subtle,
                true: colors.primary
              }}
              value={settings.geminiEnabled}
            />
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.labelRow}>
            <Text style={styles.inputLabel}>Chave da API Gemini</Text>
            <View style={styles.headerActions}>
              <Pressable
                accessibilityLabel={showApiKey ? 'Ocultar chave' : 'Mostrar chave'}
                onPress={() => setShowApiKey((current) => !current)}
                style={styles.iconButton}
              >
                <Ionicons
                  color={colors.textSoft}
                  name={showApiKey ? 'eye-off-outline' : 'eye-outline'}
                  size={17}
                />
              </Pressable>
              <Pressable
                accessibilityLabel="Limpar chave"
                onPress={handleClearApiKey}
                style={styles.iconButton}
              >
                <Ionicons color={colors.danger} name="trash-outline" size={16} />
              </Pressable>
            </View>
          </View>

          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={updateApiKey}
            onEndEditing={saveCurrentSettings}
            placeholder="Cole sua chave para teste interno"
            placeholderTextColor={colors.mutedStrong}
            secureTextEntry={!showApiKey}
            style={styles.input}
            value={settings.geminiApiKey}
          />

          <Text style={styles.securityNote}>
            Esta integração direta com API key é apenas para teste interno. Não
            publicar app de produção com chave embutida ou armazenada no cliente.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.inputLabel}>Modelo</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={updateModel}
            onEndEditing={saveCurrentSettings}
            placeholder={DEFAULT_GEMINI_MODEL}
            placeholderTextColor={colors.mutedStrong}
            style={styles.input}
            value={settings.geminiModel}
          />

          <View style={styles.modelChipRow}>
            {modelSuggestions.map((model) => {
              const active = settings.geminiModel === model;

              return (
                <Pressable
                  key={model}
                  onPress={() => selectModel(model)}
                  style={[styles.modelChip, active && styles.modelChipActive]}
                >
                  <Text style={[styles.modelChipText, active && styles.modelChipTextActive]}>
                    {model}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable
          disabled={testing}
          onPress={handleTestConnection}
          style={({ pressed }) => [
            styles.testButton,
            testing && styles.testButtonDisabled,
            pressed && !testing && styles.testButtonPressed
          ]}
        >
          {testing ? (
            <ActivityIndicator color={colors.background} size="small" />
          ) : (
            <Ionicons color={colors.background} name="flash-outline" size={18} />
          )}
          <Text style={styles.testButtonText}>
            {testing ? 'Testando...' : 'Testar conexão'}
          </Text>
        </Pressable>

        {statusMessage ? (
          <View
            style={[
              styles.statusBox,
              statusTone === 'success' ? styles.statusSuccess : styles.statusError
            ]}
          >
            <Ionicons
              color={statusTone === 'success' ? colors.success : colors.danger}
              name={statusTone === 'success' ? 'checkmark-circle-outline' : 'alert-circle-outline'}
              size={18}
            />
            <Text style={styles.statusText}>{statusMessage}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

function normalizeSettings(settings: GeminiSettings): GeminiSettings {
  return {
    geminiApiKey: settings.geminiApiKey.trim(),
    geminiEnabled: settings.geminiEnabled,
    geminiModel: settings.geminiModel.trim() || DEFAULT_GEMINI_MODEL
  };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: spacing.md
  },
  cardDescription: {
    ...typography.body,
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 3
  },
  cardTitle: {
    ...typography.cardTitle,
    color: colors.text,
    fontSize: 15
  },
  content: {
    padding: spacing.md,
    paddingBottom: 96
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8
  },
  headerCopy: {
    flex: 1
  },
  headerIcon: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.accent + '77',
    borderRadius: 21,
    borderWidth: 1,
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  iconButton: {
    alignItems: 'center',
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    height: 32,
    justifyContent: 'center',
    width: 32
  },
  input: {
    backgroundColor: colors.elevated,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    borderWidth: 1,
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: spacing.sm,
    minHeight: 46,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  inputLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800'
  },
  labelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  loadingState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    padding: spacing.md
  },
  loadingText: {
    ...typography.body,
    color: colors.muted,
    marginTop: spacing.sm
  },
  modelChip: {
    backgroundColor: colors.subtle,
    borderColor: colors.border,
    borderRadius: radius.sm,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  modelChipActive: {
    backgroundColor: colors.primary + '18',
    borderColor: colors.primary
  },
  modelChipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: spacing.sm
  },
  modelChipText: {
    color: colors.textSoft,
    fontSize: 11,
    fontWeight: '700'
  },
  modelChipTextActive: {
    color: colors.primaryMuted
  },
  safeArea: {
    backgroundColor: colors.background,
    flex: 1
  },
  securityNote: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: spacing.sm
  },
  statusBox: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.md
  },
  statusError: {
    backgroundColor: colors.danger + '12',
    borderColor: colors.danger + '66'
  },
  statusSuccess: {
    backgroundColor: colors.success + '12',
    borderColor: colors.success + '66'
  },
  statusText: {
    ...typography.body,
    color: colors.textSoft,
    flex: 1,
    fontSize: 13,
    lineHeight: 19
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2
  },
  switchCopy: {
    flex: 1,
    paddingRight: spacing.md
  },
  switchRow: {
    alignItems: 'center',
    flexDirection: 'row'
  },
  testButton: {
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    marginTop: spacing.lg,
    minHeight: 48,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm
  },
  testButtonDisabled: {
    opacity: 0.68
  },
  testButtonPressed: {
    opacity: 0.84,
    transform: [{ scale: 0.99 }]
  },
  testButtonText: {
    ...typography.button,
    color: colors.background,
    fontSize: 13
  },
  title: {
    ...typography.screenTitle,
    color: colors.text,
    fontSize: 24
  },
  warningCard: {
    alignItems: 'flex-start',
    backgroundColor: colors.elevated,
    borderColor: colors.accent + '55',
    borderRadius: radius.lg,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
    padding: spacing.md
  },
  warningText: {
    ...typography.body,
    color: colors.textSoft,
    flex: 1,
    fontSize: 12,
    lineHeight: 18
  }
});
