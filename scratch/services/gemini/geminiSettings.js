"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_GEMINI_MODEL = void 0;
exports.getGeminiSettings = getGeminiSettings;
exports.saveGeminiSettings = saveGeminiSettings;
exports.clearGeminiApiKey = clearGeminiApiKey;
exports.isGeminiConfigured = isGeminiConfigured;
const SecureStore = require("expo-secure-store");
const geminiConfig_1 = require("./geminiConfig");
exports.DEFAULT_GEMINI_MODEL = geminiConfig_1.GEMINI_DEFAULT_CONFIG.model;
const SETTINGS_KEYS = {
    enabled: 'clivo.gemini.enabled',
    apiKey: 'clivo.gemini.apiKey',
    model: 'clivo.gemini.model'
};
// Esta integração direta com API key é apenas para teste interno.
// Não publicar app de produção com chave embutida ou armazenada no cliente.
async function getGeminiSettings() {
    const savedSettings = await loadSavedGeminiSettings();
    return {
        geminiApiKey: savedSettings.geminiApiKey?.trim() || geminiConfig_1.GEMINI_DEFAULT_CONFIG.apiKey,
        geminiEnabled: savedSettings.geminiEnabled ?? geminiConfig_1.GEMINI_DEFAULT_CONFIG.enabled,
        geminiModel: savedSettings.geminiModel?.trim() || geminiConfig_1.GEMINI_DEFAULT_CONFIG.model
    };
}
async function loadSavedGeminiSettings() {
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
async function saveGeminiSettings(settings) {
    const apiKey = settings.geminiApiKey.trim();
    await Promise.all([
        SecureStore.setItemAsync(SETTINGS_KEYS.enabled, String(settings.geminiEnabled)),
        apiKey && apiKey !== geminiConfig_1.GEMINI_DEFAULT_CONFIG.apiKey
            ? SecureStore.setItemAsync(SETTINGS_KEYS.apiKey, apiKey)
            : SecureStore.deleteItemAsync(SETTINGS_KEYS.apiKey),
        SecureStore.setItemAsync(SETTINGS_KEYS.model, settings.geminiModel.trim() || exports.DEFAULT_GEMINI_MODEL)
    ]);
}
async function clearGeminiApiKey() {
    await SecureStore.deleteItemAsync(SETTINGS_KEYS.apiKey);
}
async function isGeminiConfigured() {
    const settings = await getGeminiSettings();
    return Boolean(settings.geminiEnabled &&
        settings.geminiApiKey.trim() &&
        settings.geminiModel.trim());
}
