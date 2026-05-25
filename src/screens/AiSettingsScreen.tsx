import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenContainer } from '../components/ScreenContainer';
import {
  AI_PROVIDER_PRESETS,
  AiApiProvider,
  AiProviderSettings,
  AiProviderType,
  DEFAULT_AI_PROVIDER_ID,
  createCustomProvider,
  createDefaultGeminiProvider,
  getActiveAiProvider,
  getAiProviderSettings,
  getProviderLabel,
  saveAiProviderSettings
} from '../services/ai/aiSettings';
import { testAiConnection } from '../services/ai/aiService';
import { GEMINI_DEFAULT_CONFIG } from '../services/gemini/geminiConfig';
import { radius, sharedStyles, spacing, typography, useAppTheme } from '../theme';
import { RootStackParamList } from '../navigation/types';

const providerOptions: AiProviderType[] = ['openai', 'openrouter', 'groq'];

const modelSuggestions: Record<AiProviderType, string[]> = {
  gemini: ['gemini-2.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3-flash-preview'],
  groq: ['llama-3.1-8b-instant', 'llama-3.3-70b-versatile'],
  openai: ['gpt-4o-mini', 'gpt-4.1-mini'],
  openrouter: ['openai/gpt-4o-mini', 'google/gemini-2.0-flash-001']
};

const providerBrandStyles: Record<AiProviderType, { main: string; icon: keyof typeof Ionicons.glyphMap; desc: string }> = {
  gemini: { main: '#6366F1', icon: 'logo-google', desc: 'Infraestrutura nativa Clivo' },
  openai: { main: '#10B981', icon: 'sparkles-outline', desc: 'Gpt-4o-mini e raciocínio avançado' },
  groq: { main: '#F97316', icon: 'speedometer-outline', desc: 'Respostas em tempo real com baixa latência' },
  openrouter: { main: '#8B5CF6', icon: 'git-network-outline', desc: 'Acesso a múltiplos modelos globais' }
};

const initialSettings: AiProviderSettings = {
  activeProviderId: DEFAULT_AI_PROVIDER_ID,
  enabled: true,
  providers: [createDefaultGeminiProvider()]
};

const emptyNewProvider = {
  apiKey: '',
  model: AI_PROVIDER_PRESETS.openai.defaultModel,
  name: '',
  type: 'openai' as AiProviderType
};

type AiSettingsNavigation = NativeStackNavigationProp<RootStackParamList, 'AiSettings'>;

export function AiSettingsScreen() {
  const navigation = useNavigation<AiSettingsNavigation>();
  const { colors, isDark } = useAppTheme();

  const [settings, setSettings] = useState<AiProviderSettings>(initialSettings);
  const [apiKeyDrafts, setApiKeyDrafts] = useState<Record<string, string>>({});
  const [newProvider, setNewProvider] = useState(emptyNewProvider);
  const [loading, setLoading] = useState(true);
  const [testing, setTesting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusTone, setStatusTone] = useState<'success' | 'error' | 'info'>('info');
  const [showApiKey, setShowApiKey] = useState<Record<string, boolean>>({});
  const [showNewApiKey, setShowNewApiKey] = useState(false);
  const [showAddApi, setShowAddApi] = useState(false);
  const [activeTab, setActiveTab] = useState<'connection' | 'providers' | 'new'>('connection');

  const activeProvider = useMemo(() => getActiveAiProvider(settings), [settings]);

  useEffect(() => {
    getAiProviderSettings()
      .then((storedSettings) => {
        setSettings(storedSettings);
      })
      .finally(() => setLoading(false));
  }, []);

  const persistSettings = useCallback(async (nextSettings: AiProviderSettings) => {
    setSettings(nextSettings);
    await saveAiProviderSettings(nextSettings);
  }, []);

  async function saveCurrentSettings(nextSettings = settings) {
    await persistSettings(nextSettings);
    setApiKeyDrafts({});
    return nextSettings;
  }

  async function handleToggleAi(enabled: boolean) {
    setStatusMessage('');
    await persistSettings({
      ...settings,
      enabled
    });
  }

  function updateProvider(providerId: string, patch: Partial<AiApiProvider>) {
    setStatusMessage('');
    setSettings((currentSettings) => ({
      ...currentSettings,
      providers: currentSettings.providers.map((provider) =>
        provider.id === providerId ? { ...provider, ...patch } : provider
      )
    }));
  }

  async function selectActiveProvider(providerId: string) {
    setStatusMessage('');
    await persistSettings({
      ...settings,
      activeProviderId: providerId,
      enabled: true
    });
  }

  function updateProviderApiKey(provider: AiApiProvider, apiKey: string) {
    setApiKeyDrafts((currentDrafts) => ({
      ...currentDrafts,
      [provider.id]: apiKey
    }));
    updateProvider(provider.id, {
      apiKey: apiKey.trim() || getFallbackApiKey(provider)
    });
  }

  async function clearProviderApiKey(provider: AiApiProvider) {
    const nextSettings = {
      ...settings,
      providers: settings.providers.map((currentProvider) =>
        currentProvider.id === provider.id
          ? { ...currentProvider, apiKey: getFallbackApiKey(currentProvider) }
          : currentProvider
      )
    };

    setApiKeyDrafts((currentDrafts) => ({
      ...currentDrafts,
      [provider.id]: ''
    }));
    setStatusMessage('');
    await persistSettings(nextSettings);
  }

  async function removeProvider(provider: AiApiProvider) {
    if (provider.id === DEFAULT_AI_PROVIDER_ID) {
      Alert.alert('Gemini padrão', 'O provedor Gemini padrão não pode ser removido.');
      return;
    }

    const providers = settings.providers.filter((currentProvider) => currentProvider.id !== provider.id);
    const nextSettings = {
      ...settings,
      activeProviderId:
        settings.activeProviderId === provider.id ? DEFAULT_AI_PROVIDER_ID : settings.activeProviderId,
      providers
    };

    setStatusMessage('');
    await persistSettings(nextSettings);
  }

  async function addCustomApiProvider() {
    const provider = createCustomProvider(newProvider);

    if (!provider.model || !provider.apiKey) {
      setStatusTone('error');
      setStatusMessage('Escolha o provedor, informe o modelo e cole a chave da API.');
      return;
    }

    const nextSettings = {
      activeProviderId: provider.id,
      enabled: true,
      providers: [...settings.providers, provider]
    };

    setNewProvider(emptyNewProvider);
    setStatusMessage('');
    setShowAddApi(false);
    await persistSettings(nextSettings);
    setActiveTab('providers');
  }

  async function handleTestConnection() {
    setTesting(true);
    setStatusMessage('');

    try {
      const currentSettings = await saveCurrentSettings();
      await testAiConnection(currentSettings);
      setStatusTone('success');
      setStatusMessage(`${getProviderDisplayName(getActiveAiProvider(currentSettings))} conectado com sucesso.`);
    } catch {
      setStatusTone('error');
      setStatusMessage('Não foi possível conectar. Verifique API ativa, chave, modelo ou internet.');
    } finally {
      setTesting(false);
    }
  }

  if (loading) {
    return (
      <ScreenContainer>
        <View style={styles.loadingState}>
          <ActivityIndicator color={colors.primary} size="large" />
          <Text style={[styles.loadingText, { color: colors.textSoft }]}>Carregando configurações...</Text>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scroll>
      {/* ── Cabeçalho customizado ── */}
      <View style={styles.headerRow}>
        <Pressable
          accessibilityLabel="Voltar"
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [
            styles.backButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowOpacity: isDark ? 0 : 0.04
            },
            pressed && styles.pressed
          ]}
        >
          <Ionicons color={colors.text} name="chevron-back" size={22} />
        </Pressable>
        <View style={styles.headerCopy}>
          <View style={styles.titleRow}>
            <Text style={[sharedStyles.screenTitle, { color: colors.text }]}>Configurações de IA</Text>
            <Ionicons color={colors.accent} name="sparkles" size={18} style={styles.sparkleIcon} />
          </View>
          <Text style={[sharedStyles.screenSubtitle, { color: colors.textSecondary }]}>
            Escolha o provedor de inteligência artificial e configure as chaves de API.
          </Text>
        </View>
      </View>

      {/* ── Aviso de segurança ── */}
      <View
        style={[
          styles.warningCard,
          {
            backgroundColor: isDark ? 'rgba(214, 168, 79, 0.08)' : 'rgba(214, 168, 79, 0.05)',
            borderColor: 'rgba(214, 168, 79, 0.25)'
          }
        ]}
      >
        <View style={styles.warningIconBg}>
          <Ionicons color={colors.accent} name="shield-half-outline" size={18} />
        </View>
        <Text style={[styles.warningText, { color: colors.textSoft }]}>
          Uso experimental. As chaves de API fornecidas são armazenadas localmente com segurança no dispositivo.
        </Text>
      </View>

      {/* ── Abas ── */}
      <View style={[styles.tabBar, { backgroundColor: colors.subtle, borderColor: colors.border }]}>
        {(['connection', 'providers', 'new'] as const).map((tab) => {
          const isActive = activeTab === tab;
          const labels = { connection: 'Conexão', providers: 'Provedores', new: '+ Novo' };
          const icons = { connection: 'flash-outline', providers: 'server-outline', new: 'add-circle-outline' } as const;
          return (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tabItem, isActive && { backgroundColor: colors.card, borderColor: colors.primary + '55' }]}
            >
              <Ionicons color={isActive ? colors.primary : colors.muted} name={icons[tab]} size={15} />
              <Text style={[styles.tabLabel, { color: isActive ? colors.primary : colors.muted }]}>{labels[tab]}</Text>
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'connection' && (<>
      {/* ── Chave Geral (Toggle) ── */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowOpacity: isDark ? 0 : 0.03
          }
        ]}
      >
        <View style={styles.switchRow}>
          <View style={styles.switchCopy}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>Usar IA online na Airmedys</Text>
            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              Quando desligado, o aplicativo utiliza apenas o motor de busca local estruturado.
            </Text>
          </View>
          <Switch
            onValueChange={handleToggleAi}
            thumbColor={settings.enabled ? (isDark ? colors.primary : '#FFFFFF') : colors.muted}
            trackColor={{ false: colors.border, true: colors.primary + '66' }}
            value={settings.enabled}
          />
        </View>

        <View style={[styles.activeProviderBox, { backgroundColor: colors.subtle, borderColor: colors.border }]}>
          <View style={styles.activeProviderIndicator}>
            <View style={[styles.statusDot, { backgroundColor: settings.enabled ? colors.success : colors.danger }]} />
            <Text style={[styles.activeProviderLabel, { color: colors.textSecondary }]}>Status do Motor: </Text>
            <Text style={[styles.activeProviderStatus, { color: settings.enabled ? colors.success : colors.danger }]}>
              {settings.enabled ? 'Ativo Online' : 'Apenas Local'}
            </Text>
          </View>
          <View style={styles.activeProviderInfoRow}>
            <Ionicons color={colors.primary} name="server-outline" size={14} />
            <Text style={[styles.activeProviderName, { color: colors.text }]}>
              Provedor Atual: <Text style={{ color: colors.primaryMuted }}>{getProviderDisplayName(activeProvider)}</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* ── Botão Testar API ativa ── */}
      <Pressable
        disabled={testing}
        onPress={handleTestConnection}
        style={({ pressed }) => [
          styles.testButton,
          { backgroundColor: colors.primary },
          testing && styles.testButtonDisabled,
          pressed && !testing && styles.testButtonPressed
        ]}
      >
        {testing ? (
          <ActivityIndicator color="#FFFFFF" size="small" style={styles.testSpinner} />
        ) : (
          <Ionicons color="#FFFFFF" name="flash-outline" size={16} />
        )}
        <Text style={styles.testButtonText}>
          {testing ? 'Testando Conexão...' : 'Testar Conexão com API Ativa'}
        </Text>
      </Pressable>

      {/* ── Toast de Conexão ── */}
      {statusMessage ? (
        <View
          style={[
            styles.statusBox,
            statusTone === 'success'
              ? {
                  backgroundColor: isDark ? 'rgba(73, 211, 160, 0.08)' : 'rgba(73, 211, 160, 0.05)',
                  borderColor: 'rgba(73, 211, 160, 0.25)'
                }
              : {
                  backgroundColor: isDark ? 'rgba(248, 113, 113, 0.08)' : 'rgba(248, 113, 113, 0.05)',
                  borderColor: 'rgba(248, 113, 113, 0.25)'
                }
          ]}
        >
          <Ionicons
            color={statusTone === 'success' ? colors.success : colors.danger}
            name={statusTone === 'success' ? 'checkmark-circle' : 'alert-circle'}
            size={18}
          />
          <Text style={[styles.statusText, { color: colors.textSoft }]}>{statusMessage}</Text>
        </View>
      ) : null}
      </>)}

      {activeTab === 'providers' && (<>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Provedores Disponíveis</Text>

      {/* ── Lista de Provedores ── */}
      {settings.providers.map((provider) => {
        const isActive = settings.activeProviderId === provider.id;
        const brand = providerBrandStyles[provider.type] || { main: colors.primary, icon: 'sparkles', desc: '' };
        const keyIsVisible = showApiKey[provider.id] ?? false;

        return (
          <View
            key={provider.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.card,
                borderColor: isActive ? brand.main + '77' : colors.border,
                borderLeftWidth: 4,
                borderLeftColor: brand.main,
                shadowOpacity: isDark ? 0 : 0.04
              }
            ]}
          >
            <View style={styles.providerHeader}>
              <View style={[styles.providerIconContainer, { backgroundColor: brand.main + '15' }]}>
                <Ionicons color={brand.main} name={brand.icon} size={20} />
              </View>
              <View style={styles.providerTitleBlock}>
                <Text style={[styles.cardTitle, { color: colors.text }]}>{getProviderDisplayName(provider)}</Text>
                <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
                  {brand.desc || getProviderLabel(provider.type)}
                </Text>
              </View>
              {provider.id !== DEFAULT_AI_PROVIDER_ID ? (
                <Pressable
                  onPress={() => removeProvider(provider)}
                  style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
                >
                  <Ionicons color={colors.danger} name="trash-outline" size={16} />
                </Pressable>
              ) : null}
            </View>

            {/* Ações Ativar */}
            {!isActive ? (
              <Pressable
                onPress={() => selectActiveProvider(provider.id)}
                style={({ pressed }) => [
                  styles.activateButton,
                  { borderColor: colors.border },
                  pressed && styles.pressed
                ]}
              >
                <Ionicons color={colors.textSecondary} name="checkmark-circle-outline" size={15} />
                <Text style={[styles.activateButtonText, { color: colors.textSecondary }]}>
                  Usar este provedor
                </Text>
              </Pressable>
            ) : (
              <View style={[styles.activeBadge, { backgroundColor: brand.main + '20' }]}>
                <Ionicons color={brand.main} name="checkmark-circle" size={14} />
                <Text style={[styles.activeBadgeText, { color: brand.main }]}>Ativo no aplicativo</Text>
              </View>
            )}

            {/* Campos de Configuração */}
            <View style={styles.divider} />

            {provider.id !== DEFAULT_AI_PROVIDER_ID ? (
              <View style={styles.fieldGroup}>
                <Text style={[styles.inputLabel, { color: colors.text }]}>Nome Personalizado</Text>
                <TextInput
                  onChangeText={(name) => updateProvider(provider.id, { name })}
                  onEndEditing={() => saveCurrentSettings()}
                  placeholder={getProviderLabel(provider.type)}
                  placeholderTextColor={colors.muted}
                  style={[
                    styles.input,
                    { backgroundColor: colors.subtle, borderColor: colors.border, color: colors.text }
                  ]}
                  value={provider.name}
                />
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Modelo</Text>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(model) => updateProvider(provider.id, { model })}
                onEndEditing={() => saveCurrentSettings()}
                placeholder={AI_PROVIDER_PRESETS[provider.type].defaultModel}
                placeholderTextColor={colors.muted}
                style={[
                  styles.input,
                  { backgroundColor: colors.subtle, borderColor: colors.border, color: colors.text }
                ]}
                value={provider.model}
              />
            </View>

            {/* Chips de Sugestões de Modelos */}
            <View style={styles.chipRow}>
              {modelSuggestions[provider.type].map((model) => {
                const isSelected = provider.model === model;
                return (
                  <Pressable
                    key={model}
                    onPress={() => {
                      const nextSettings = {
                        ...settings,
                        providers: settings.providers.map((currentProvider) =>
                          currentProvider.id === provider.id
                            ? { ...currentProvider, model }
                            : currentProvider
                        )
                      };
                      saveCurrentSettings(nextSettings);
                    }}
                    style={({ pressed }) => [
                      styles.modelChip,
                      {
                        backgroundColor: isSelected ? brand.main + '20' : colors.subtle,
                        borderColor: isSelected ? brand.main : colors.border
                      },
                      pressed && styles.pressed
                    ]}
                  >
                    <Text
                      style={[
                        styles.modelChipText,
                        { color: isSelected ? brand.main : colors.textSecondary }
                      ]}
                    >
                      {model}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* API Key com Olho */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.inputLabel, { color: colors.text }]}>Chave da API</Text>
              <View style={[styles.inputContainer, { backgroundColor: colors.subtle, borderColor: colors.border }]}>
                <TextInput
                  autoCapitalize="none"
                  autoCorrect={false}
                  onChangeText={(apiKey) => updateProviderApiKey(provider, apiKey)}
                  onEndEditing={() => saveCurrentSettings()}
                  placeholder="Cole sua chave de API aqui"
                  placeholderTextColor={colors.muted}
                  secureTextEntry={!keyIsVisible}
                  style={[styles.inputField, { color: colors.text }]}
                  value={apiKeyDrafts[provider.id] ?? ''}
                />
                <View style={styles.inputActionRow}>
                  <Pressable
                    accessibilityLabel="Alternar visibilidade da chave"
                    onPress={() => setShowApiKey((prev) => ({ ...prev, [provider.id]: !keyIsVisible }))}
                    style={styles.inputActionButton}
                  >
                    <Ionicons
                      color={keyIsVisible ? brand.main : colors.textSecondary}
                      name={keyIsVisible ? 'eye-off-outline' : 'eye-outline'}
                      size={18}
                    />
                  </Pressable>
                  {provider.apiKey ? (
                    <Pressable
                      accessibilityLabel="Limpar chave"
                      onPress={() => clearProviderApiKey(provider)}
                      style={styles.inputActionButton}
                    >
                      <Ionicons color={colors.danger} name="trash-outline" size={17} />
                    </Pressable>
                  ) : null}
                </View>
              </View>
            </View>

            {provider.apiKey ? (
              <View
                style={[
                  styles.configuredKeyBox,
                  {
                    backgroundColor: isDark ? 'rgba(73, 211, 160, 0.08)' : 'rgba(73, 211, 160, 0.05)',
                    borderColor: 'rgba(73, 211, 160, 0.25)'
                  }
                ]}
              >
                <Ionicons color={colors.success} name="checkmark-circle-outline" size={15} />
                <Text style={[styles.configuredKeyText, { color: colors.textSoft }]}>
                  Chave configurada e salva {provider.id === DEFAULT_AI_PROVIDER_ID ? '(Sistema)' : ''}
                </Text>
              </View>
            ) : null}
          </View>
        );
      })}
      </>)}

      {activeTab === 'new' && (<>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              shadowOpacity: isDark ? 0 : 0.03
            }
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.text }]}>Novo Provedor Customizado</Text>
          <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
            Preencha os campos abaixo para conectar uma nova API privada de inteligência artificial.
          </Text>

          <Text style={[styles.inputLabel, { color: colors.text, marginTop: spacing.md }]}>Provedor Base</Text>
          
          <View style={styles.providerGrid}>
            {providerOptions.map((type) => {
              const isActive = newProvider.type === type;
              const brand = providerBrandStyles[type] || { main: colors.primary, icon: 'sparkles' };
              
              return (
                <Pressable
                  key={type}
                  onPress={() =>
                    setNewProvider((current) => ({
                      ...current,
                      model: AI_PROVIDER_PRESETS[type].defaultModel,
                      name: current.name,
                      type
                    }))
                  }
                  style={({ pressed }) => [
                    styles.providerGridOption,
                    {
                      backgroundColor: isActive ? brand.main + '12' : colors.subtle,
                      borderColor: isActive ? brand.main : colors.border
                    },
                    pressed && styles.pressed
                  ]}
                >
                  <Ionicons
                    color={isActive ? brand.main : colors.textSecondary}
                    name={brand.icon}
                    size={16}
                  />
                  <Text
                    style={[
                      styles.providerGridOptionText,
                      { color: isActive ? colors.text : colors.textSecondary }
                    ]}
                  >
                    {getProviderLabel(type)}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.inputLabel, { color: colors.text }]}>Nome do Provedor (Opcional)</Text>
            <TextInput
              onChangeText={(name) => setNewProvider((current) => ({ ...current, name }))}
              placeholder={getProviderLabel(newProvider.type)}
              placeholderTextColor={colors.muted}
              style={[
                styles.input,
                { backgroundColor: colors.subtle, borderColor: colors.border, color: colors.text }
              ]}
              value={newProvider.name}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={[styles.inputLabel, { color: colors.text }]}>Modelo</Text>
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              onChangeText={(model) => setNewProvider((current) => ({ ...current, model }))}
              placeholder={AI_PROVIDER_PRESETS[newProvider.type].defaultModel}
              placeholderTextColor={colors.muted}
              style={[
                styles.input,
                { backgroundColor: colors.subtle, borderColor: colors.border, color: colors.text }
              ]}
              value={newProvider.model}
            />
          </View>

          {/* Sugestões de Modelos para Novo Provedor */}
          <View style={styles.chipRow}>
            {modelSuggestions[newProvider.type].map((model) => {
              const isSelected = newProvider.model === model;
              const brandColor = providerBrandStyles[newProvider.type]?.main || colors.primary;
              return (
                <Pressable
                  key={model}
                  onPress={() => setNewProvider((current) => ({ ...current, model }))}
                  style={({ pressed }) => [
                    styles.modelChip,
                    {
                      backgroundColor: isSelected ? brandColor + '20' : colors.subtle,
                      borderColor: isSelected ? brandColor : colors.border
                    },
                    pressed && styles.pressed
                  ]}
                >
                  <Text
                    style={[
                      styles.modelChipText,
                      { color: isSelected ? brandColor : colors.textSecondary }
                    ]}
                  >
                    {model}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Chave de API para Novo Provedor */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.inputLabel, { color: colors.text }]}>Chave de API</Text>
            <View style={[styles.inputContainer, { backgroundColor: colors.subtle, borderColor: colors.border }]}>
              <TextInput
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(apiKey) => setNewProvider((current) => ({ ...current, apiKey }))}
                placeholder="Insira a chave da API"
                placeholderTextColor={colors.muted}
                secureTextEntry={!showNewApiKey}
                style={[styles.inputField, { color: colors.text }]}
                value={newProvider.apiKey}
              />
              <View style={styles.inputActionRow}>
                <Pressable
                  accessibilityLabel="Alternar visibilidade da chave"
                  onPress={() => setShowNewApiKey((prev) => !prev)}
                  style={styles.inputActionButton}
                >
                  <Ionicons
                    color={showNewApiKey ? colors.primary : colors.textSecondary}
                    name={showNewApiKey ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                  />
                </Pressable>
              </View>
            </View>
          </View>

          <Pressable
            onPress={addCustomApiProvider}
            style={({ pressed }) => [
              styles.addButton,
              { backgroundColor: colors.primary },
              pressed && styles.pressed
            ]}
          >
            <Ionicons color="#FFFFFF" name="checkmark-outline" size={16} />
            <Text style={styles.addButtonText}>Salvar e Adicionar</Text>
          </Pressable>
        </View>
      </>)}
    </ScreenContainer>
  );
}

function getProviderDisplayName(provider?: AiApiProvider) {
  if (!provider) {
    return 'Nenhuma API';
  }

  return provider.name || getProviderLabel(provider.type);
}

function getFallbackApiKey(provider: AiApiProvider) {
  return provider.id === DEFAULT_AI_PROVIDER_ID ? GEMINI_DEFAULT_CONFIG.apiKey : '';
}

const styles = StyleSheet.create({
  backButton: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    height: 44,
    justifyContent: 'center',
    width: 44,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  sparkleIcon: {
    marginLeft: 6,
    marginTop: 2
  },
  headerCopy: {
    flex: 1,
    paddingLeft: spacing.md
  },
  headerRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    marginBottom: spacing.md
  },
  warningCard: {
    alignItems: 'center',
    borderRadius: radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  warningIconBg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(214, 168, 79, 0.1)',
    alignItems: 'center',
    justifyContent: 'center'
  },
  warningText: {
    ...typography.body,
    flex: 1,
    fontSize: 12,
    lineHeight: 18
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  cardTitle: {
    ...typography.cardTitle,
    fontSize: 15,
    fontWeight: '700'
  },
  cardDescription: {
    ...typography.body,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4
  },
  switchRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  switchCopy: {
    flex: 1,
    paddingRight: spacing.md
  },
  activeProviderBox: {
    borderRadius: radius.md,
    borderWidth: 1,
    marginTop: spacing.md,
    padding: spacing.md,
    gap: 6
  },
  activeProviderIndicator: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6
  },
  activeProviderLabel: {
    fontSize: 12,
    fontWeight: '600'
  },
  activeProviderStatus: {
    fontSize: 12,
    fontWeight: '800'
  },
  activeProviderInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2
  },
  activeProviderName: {
    fontSize: 13,
    fontWeight: '700'
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 16,
    marginTop: spacing.sm,
    marginBottom: spacing.md
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm
  },
  providerIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center'
  },
  providerTitleBlock: {
    flex: 1
  },
  deleteButton: {
    padding: 8
  },
  activateButton: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    marginTop: spacing.md,
    paddingVertical: 9,
    width: '100%'
  },
  activateButtonText: {
    fontSize: 12,
    fontWeight: '800'
  },
  activeBadge: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    marginTop: spacing.md,
    paddingVertical: 9,
    width: '100%'
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '800'
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(128,128,128,0.1)',
    marginVertical: spacing.md
  },
  fieldGroup: {
    marginBottom: spacing.sm
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 6
  },
  input: {
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 13,
    fontWeight: '600',
    height: 44,
    paddingHorizontal: 12
  },
  inputContainer: {
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 46
  },
  inputField: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    height: '100%',
    paddingHorizontal: 12
  },
  inputActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 6
  },
  inputActionButton: {
    padding: 8
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
    marginBottom: spacing.md
  },
  modelChip: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6
  },
  modelChipText: {
    fontSize: 11,
    fontWeight: '700'
  },
  configuredKeyBox: {
    alignItems: 'center',
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 6,
    marginTop: spacing.sm,
    paddingHorizontal: 10,
    paddingVertical: 8
  },
  configuredKeyText: {
    fontSize: 11,
    fontWeight: '700'
  },
  accordionToggle: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    padding: spacing.md,
    marginBottom: spacing.md
  },
  accordionToggleText: {
    ...typography.cardTitle,
    flex: 1,
    fontSize: 14,
    fontWeight: '700'
  },
  providerGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.md,
    marginTop: 4
  },
  providerGridOption: {
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    flex: 1,
    flexDirection: 'column',
    gap: 4,
    paddingVertical: 10
  },
  providerGridOptionText: {
    fontSize: 11,
    fontWeight: '700'
  },
  addButton: {
    alignItems: 'center',
    borderRadius: 12,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    marginTop: spacing.md,
    minHeight: 44,
    width: '100%'
  },
  addButtonText: {
    ...typography.button,
    color: '#FFFFFF',
    fontSize: 13
  },
  testButton: {
    alignItems: 'center',
    borderRadius: 16,
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    marginTop: spacing.sm,
    minHeight: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3
  },
  testButtonDisabled: {
    opacity: 0.65
  },
  testButtonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }]
  },
  testButtonText: {
    ...typography.button,
    color: '#FFFFFF',
    fontSize: 13
  },
  testSpinner: {
    marginRight: 4
  },
  statusBox: {
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
    padding: spacing.md
  },
  statusText: {
    ...typography.body,
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '600'
  },
  loadingState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 120
  },
  loadingText: {
    ...typography.body,
    fontSize: 14,
    marginTop: spacing.md
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }]
  },
  tabBar: {
    flexDirection: 'row',
    borderRadius: 16,
    borderWidth: 1,
    padding: 4,
    marginBottom: spacing.md,
    gap: 4
  },
  tabItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'transparent'
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '800'
  }
});
