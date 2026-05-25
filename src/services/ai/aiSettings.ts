import * as SecureStore from 'expo-secure-store';

import { GEMINI_DEFAULT_CONFIG } from '../gemini/geminiConfig';
import { getGeminiSettings } from '../gemini/geminiSettings';

export type AiProviderType = 'gemini' | 'openai' | 'openrouter' | 'groq';

export type AiApiProvider = {
  apiKey: string;
  baseUrl?: string;
  enabled: boolean;
  id: string;
  model: string;
  name: string;
  type: AiProviderType;
};

export type AiProviderSettings = {
  activeProviderId: string;
  enabled: boolean;
  providers: AiApiProvider[];
};

export const DEFAULT_AI_PROVIDER_ID = 'gemini-default';

export const AI_PROVIDER_PRESETS: Record<
  AiProviderType,
  { defaultModel: string; label: string }
> = {
  gemini: {
    defaultModel: GEMINI_DEFAULT_CONFIG.model,
    label: 'Gemini'
  },
  groq: {
    defaultModel: 'llama-3.1-8b-instant',
    label: 'Groq'
  },
  openai: {
    defaultModel: 'gpt-4o-mini',
    label: 'OpenAI'
  },
  openrouter: {
    defaultModel: 'openai/gpt-4o-mini',
    label: 'OpenRouter'
  }
};

const SETTINGS_KEYS = {
  activeProviderId: 'clivo.ai.activeProviderId',
  enabled: 'clivo.ai.enabled',
  providers: 'clivo.ai.providers.v2'
};

const LEGACY_PROVIDER_KEY = 'clivo.ai.providers.v1';

export function createDefaultGeminiProvider(
  apiKey = GEMINI_DEFAULT_CONFIG.apiKey,
  enabled = GEMINI_DEFAULT_CONFIG.enabled,
  model = GEMINI_DEFAULT_CONFIG.model
): AiApiProvider {
  return {
    apiKey,
    enabled,
    id: DEFAULT_AI_PROVIDER_ID,
    model,
    name: 'Gemini',
    type: 'gemini'
  };
}

export async function getAiProviderSettings(): Promise<AiProviderSettings> {
  const [savedEnabled, savedActiveProviderId, savedProviders, legacyProviders] = await Promise.all([
    SecureStore.getItemAsync(SETTINGS_KEYS.enabled),
    SecureStore.getItemAsync(SETTINGS_KEYS.activeProviderId),
    SecureStore.getItemAsync(SETTINGS_KEYS.providers),
    SecureStore.getItemAsync(LEGACY_PROVIDER_KEY)
  ]);

  const migratedGemini = await getMigratedGeminiProvider();
  const parsedProviders = parseProviders(savedProviders ?? legacyProviders, migratedGemini);
  const providers = ensureDefaultGeminiProvider(parsedProviders, migratedGemini);
  const activeProviderId =
    savedActiveProviderId && providers.some((provider) => provider.id === savedActiveProviderId)
      ? savedActiveProviderId
      : DEFAULT_AI_PROVIDER_ID;

  return {
    activeProviderId,
    enabled: savedEnabled === null ? true : savedEnabled === 'true',
    providers
  };
}

export async function saveAiProviderSettings(settings: AiProviderSettings) {
  const normalizedSettings = normalizeAiProviderSettings(settings);

  await Promise.all([
    SecureStore.setItemAsync(SETTINGS_KEYS.enabled, String(normalizedSettings.enabled)),
    SecureStore.setItemAsync(SETTINGS_KEYS.activeProviderId, normalizedSettings.activeProviderId),
    SecureStore.setItemAsync(
      SETTINGS_KEYS.providers,
      JSON.stringify(normalizedSettings.providers.map(prepareProviderForStorage))
    )
  ]);
}

export function getActiveAiProvider(settings: AiProviderSettings) {
  return (
    settings.providers.find((provider) => provider.id === settings.activeProviderId) ??
    settings.providers[0]
  );
}

export async function isAiProviderConfigured() {
  const settings = await getAiProviderSettings();
  const activeProvider = getActiveAiProvider(settings);

  return Boolean(settings.enabled && isProviderReady(activeProvider));
}

export function isProviderReady(provider?: AiApiProvider) {
  return Boolean(provider?.apiKey.trim() && provider.model.trim());
}

export function normalizeAiProviderSettings(settings: AiProviderSettings): AiProviderSettings {
  const providers = ensureDefaultGeminiProvider(
    settings.providers.map((provider) => {
      const type = normalizeProviderType(provider);
      const preset = AI_PROVIDER_PRESETS[type];

      return {
        ...provider,
        apiKey: provider.apiKey.trim(),
        enabled: true,
        model: provider.model.trim() || preset.defaultModel,
        name: provider.name.trim() || preset.label,
        type
      };
    })
  );
  const activeProviderId = providers.some((provider) => provider.id === settings.activeProviderId)
    ? settings.activeProviderId
    : providers[0].id;

  return {
    activeProviderId,
    enabled: settings.enabled,
    providers
  };
}

export function createCustomProvider(params: {
  apiKey: string;
  model: string;
  name: string;
  type: AiProviderType;
}): AiApiProvider {
  const preset = AI_PROVIDER_PRESETS[params.type];

  return {
    apiKey: params.apiKey.trim(),
    enabled: true,
    id: `${params.type}-${Date.now()}`,
    model: params.model.trim() || preset.defaultModel,
    name: params.name.trim() || preset.label,
    type: params.type
  };
}

export function getProviderLabel(type: AiProviderType) {
  return AI_PROVIDER_PRESETS[type].label;
}

async function getMigratedGeminiProvider() {
  const legacyGemini = await getGeminiSettings();

  return createDefaultGeminiProvider(
    legacyGemini.geminiApiKey,
    true,
    legacyGemini.geminiModel
  );
}

function parseProviders(value: string | null, fallbackGemini: AiApiProvider) {
  if (!value) {
    return [fallbackGemini];
  }

  try {
    const parsed = JSON.parse(value) as AiApiProvider[];

    if (!Array.isArray(parsed)) {
      return [fallbackGemini];
    }

    return parsed.map((provider) => restoreStoredProvider(provider, fallbackGemini));
  } catch {
    return [fallbackGemini];
  }
}

function ensureDefaultGeminiProvider(
  providers: AiApiProvider[],
  fallbackGemini = createDefaultGeminiProvider()
) {
  const defaultProvider = providers.find((provider) => provider.id === DEFAULT_AI_PROVIDER_ID);
  const sanitizedProviders = providers.filter((provider) => provider.id !== DEFAULT_AI_PROVIDER_ID);

  return [defaultProvider ?? fallbackGemini, ...sanitizedProviders];
}

function restoreStoredProvider(provider: AiApiProvider, fallbackGemini: AiApiProvider): AiApiProvider {
  const type = normalizeProviderType(provider);
  const preset = AI_PROVIDER_PRESETS[type];

  if (provider.id === DEFAULT_AI_PROVIDER_ID) {
    return {
      ...fallbackGemini,
      ...provider,
      apiKey: provider.apiKey?.trim() || fallbackGemini.apiKey,
      enabled: true,
      model: provider.model?.trim() || fallbackGemini.model || GEMINI_DEFAULT_CONFIG.model,
      name: 'Gemini',
      type: 'gemini'
    };
  }

  return {
    apiKey: provider.apiKey ?? '',
    enabled: true,
    id: provider.id || `${type}-${Date.now()}`,
    model: provider.model || preset.defaultModel,
    name: provider.name || preset.label,
    type
  };
}

function prepareProviderForStorage(provider: AiApiProvider): AiApiProvider {
  if (provider.id === DEFAULT_AI_PROVIDER_ID && provider.apiKey === GEMINI_DEFAULT_CONFIG.apiKey) {
    return {
      ...provider,
      apiKey: ''
    };
  }

  return provider;
}

function normalizeProviderType(provider: AiApiProvider): AiProviderType {
  const storedType = (provider as AiApiProvider & { type?: string }).type;
  const baseUrl = provider.baseUrl?.toLowerCase() ?? '';

  if (storedType === 'gemini') {
    return 'gemini';
  }

  if (storedType === 'openai' || storedType === 'openrouter' || storedType === 'groq') {
    return storedType;
  }

  if (baseUrl.includes('openrouter')) {
    return 'openrouter';
  }

  if (baseUrl.includes('groq')) {
    return 'groq';
  }

  return 'openai';
}
