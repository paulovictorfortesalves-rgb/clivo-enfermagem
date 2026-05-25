import * as SecureStore from 'expo-secure-store';

import { GEMINI_DEFAULT_CONFIG } from './geminiConfig';

export type GeminiSettings = {
  geminiEnabled: boolean;
  geminiApiKey: string;
  geminiModel: string;
};

export const DEFAULT_GEMINI_MODEL = GEMINI_DEFAULT_CONFIG.model;

const SETTINGS_KEYS = {
  enabled: 'clivo.gemini.enabled',
  apiKey: 'clivo.gemini.apiKey',
  model: 'clivo.gemini.model'
};

// Esta integração direta com API key é apenas para teste interno.
// Não publicar app de produção com chave embutida ou armazenada no cliente.
export async function getGeminiSettings(): Promise<GeminiSettings> {
  const savedSettings = await loadSavedGeminiSettings();

  return {
    geminiApiKey:
      savedSettings.geminiApiKey?.trim() || GEMINI_DEFAULT_CONFIG.apiKey,
    geminiEnabled:
      savedSettings.geminiEnabled ?? GEMINI_DEFAULT_CONFIG.enabled,
    geminiModel:
      savedSettings.geminiModel?.trim() || GEMINI_DEFAULT_CONFIG.model
  };
}

async function loadSavedGeminiSettings(): Promise<Partial<GeminiSettings>> {
  const [enabled, apiKey, model] = await Promise.all([
    SecureStore.getItemAsync(SETTINGS_KEYS.enabled),
    SecureStore.getItemAsync(SETTINGS_KEYS.apiKey),
    SecureStore.getItemAsync(SETTINGS_KEYS.model)
  ]);

  return {
    geminiApiKey: apiKey ?? undefined,
    geminiEnabled: enabled === null ? undefined : enabled === 'true',
    geminiModel: model ?? undefined
  };
}

export async function saveGeminiSettings(settings: GeminiSettings) {
  const apiKey = settings.geminiApiKey.trim();

  await Promise.all([
    SecureStore.setItemAsync(SETTINGS_KEYS.enabled, String(settings.geminiEnabled)),
    apiKey && apiKey !== GEMINI_DEFAULT_CONFIG.apiKey
      ? SecureStore.setItemAsync(SETTINGS_KEYS.apiKey, apiKey)
      : SecureStore.deleteItemAsync(SETTINGS_KEYS.apiKey),
    SecureStore.setItemAsync(
      SETTINGS_KEYS.model,
      settings.geminiModel.trim() || DEFAULT_GEMINI_MODEL
    )
  ]);
}

export async function clearGeminiApiKey() {
  await SecureStore.deleteItemAsync(SETTINGS_KEYS.apiKey);
}

export async function isGeminiConfigured() {
  const settings = await getGeminiSettings();

  return Boolean(
    settings.geminiEnabled &&
      settings.geminiApiKey.trim() &&
      settings.geminiModel.trim()
  );
}
