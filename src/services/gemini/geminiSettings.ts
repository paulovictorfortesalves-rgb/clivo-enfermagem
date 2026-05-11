import * as SecureStore from 'expo-secure-store';

export type GeminiSettings = {
  geminiEnabled: boolean;
  geminiApiKey: string;
  geminiModel: string;
};

export const DEFAULT_GEMINI_MODEL = 'gemini-3.1-flash-lite';

const SETTINGS_KEYS = {
  enabled: 'clivo.gemini.enabled',
  apiKey: 'clivo.gemini.apiKey',
  model: 'clivo.gemini.model'
};

const DEFAULT_SETTINGS: GeminiSettings = {
  geminiApiKey: '',
  geminiEnabled: false,
  geminiModel: DEFAULT_GEMINI_MODEL
};

// Esta integração direta com API key é apenas para teste interno.
// Não publicar app de produção com chave embutida ou armazenada no cliente.
export async function getGeminiSettings(): Promise<GeminiSettings> {
  const [enabled, apiKey, model] = await Promise.all([
    SecureStore.getItemAsync(SETTINGS_KEYS.enabled),
    SecureStore.getItemAsync(SETTINGS_KEYS.apiKey),
    SecureStore.getItemAsync(SETTINGS_KEYS.model)
  ]);

  return {
    geminiApiKey: apiKey ?? DEFAULT_SETTINGS.geminiApiKey,
    geminiEnabled: enabled === 'true',
    geminiModel: model?.trim() || DEFAULT_SETTINGS.geminiModel
  };
}

export async function saveGeminiSettings(settings: GeminiSettings) {
  await Promise.all([
    SecureStore.setItemAsync(SETTINGS_KEYS.enabled, String(settings.geminiEnabled)),
    SecureStore.setItemAsync(SETTINGS_KEYS.apiKey, settings.geminiApiKey.trim()),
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
