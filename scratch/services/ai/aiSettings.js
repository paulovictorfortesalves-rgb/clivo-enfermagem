"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AI_PROVIDER_PRESETS = exports.DEFAULT_AI_PROVIDER_ID = void 0;
exports.createDefaultGeminiProvider = createDefaultGeminiProvider;
exports.getAiProviderSettings = getAiProviderSettings;
exports.saveAiProviderSettings = saveAiProviderSettings;
exports.getActiveAiProvider = getActiveAiProvider;
exports.isAiProviderConfigured = isAiProviderConfigured;
exports.isProviderReady = isProviderReady;
exports.normalizeAiProviderSettings = normalizeAiProviderSettings;
exports.createCustomProvider = createCustomProvider;
exports.getProviderLabel = getProviderLabel;
const SecureStore = require("expo-secure-store");
const geminiConfig_1 = require("../gemini/geminiConfig");
const geminiSettings_1 = require("../gemini/geminiSettings");
exports.DEFAULT_AI_PROVIDER_ID = 'gemini-default';
exports.AI_PROVIDER_PRESETS = {
    gemini: {
        defaultModel: geminiConfig_1.GEMINI_DEFAULT_CONFIG.model,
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
function createDefaultGeminiProvider(apiKey = geminiConfig_1.GEMINI_DEFAULT_CONFIG.apiKey, enabled = geminiConfig_1.GEMINI_DEFAULT_CONFIG.enabled, model = geminiConfig_1.GEMINI_DEFAULT_CONFIG.model) {
    return {
        apiKey,
        enabled,
        id: exports.DEFAULT_AI_PROVIDER_ID,
        model,
        name: 'Gemini',
        type: 'gemini'
    };
}
async function getAiProviderSettings() {
    const [savedEnabled, savedActiveProviderId, savedProviders, legacyProviders] = await Promise.all([
        SecureStore.getItemAsync(SETTINGS_KEYS.enabled),
        SecureStore.getItemAsync(SETTINGS_KEYS.activeProviderId),
        SecureStore.getItemAsync(SETTINGS_KEYS.providers),
        SecureStore.getItemAsync(LEGACY_PROVIDER_KEY)
    ]);
    const migratedGemini = await getMigratedGeminiProvider();
    const parsedProviders = parseProviders(savedProviders ?? legacyProviders, migratedGemini);
    const providers = ensureDefaultGeminiProvider(parsedProviders, migratedGemini);
    const activeProviderId = savedActiveProviderId && providers.some((provider) => provider.id === savedActiveProviderId)
        ? savedActiveProviderId
        : exports.DEFAULT_AI_PROVIDER_ID;
    return {
        activeProviderId,
        enabled: savedEnabled === null ? true : savedEnabled === 'true',
        providers
    };
}
async function saveAiProviderSettings(settings) {
    const normalizedSettings = normalizeAiProviderSettings(settings);
    await Promise.all([
        SecureStore.setItemAsync(SETTINGS_KEYS.enabled, String(normalizedSettings.enabled)),
        SecureStore.setItemAsync(SETTINGS_KEYS.activeProviderId, normalizedSettings.activeProviderId),
        SecureStore.setItemAsync(SETTINGS_KEYS.providers, JSON.stringify(normalizedSettings.providers.map(prepareProviderForStorage)))
    ]);
}
function getActiveAiProvider(settings) {
    return (settings.providers.find((provider) => provider.id === settings.activeProviderId) ??
        settings.providers[0]);
}
async function isAiProviderConfigured() {
    const settings = await getAiProviderSettings();
    const activeProvider = getActiveAiProvider(settings);
    return Boolean(settings.enabled && isProviderReady(activeProvider));
}
function isProviderReady(provider) {
    return Boolean(provider?.apiKey.trim() && provider.model.trim());
}
function normalizeAiProviderSettings(settings) {
    const providers = ensureDefaultGeminiProvider(settings.providers.map((provider) => {
        const type = normalizeProviderType(provider);
        const preset = exports.AI_PROVIDER_PRESETS[type];
        return {
            ...provider,
            apiKey: provider.apiKey.trim(),
            enabled: true,
            model: provider.model.trim() || preset.defaultModel,
            name: provider.name.trim() || preset.label,
            type
        };
    }));
    const activeProviderId = providers.some((provider) => provider.id === settings.activeProviderId)
        ? settings.activeProviderId
        : providers[0].id;
    return {
        activeProviderId,
        enabled: settings.enabled,
        providers
    };
}
function createCustomProvider(params) {
    const preset = exports.AI_PROVIDER_PRESETS[params.type];
    return {
        apiKey: params.apiKey.trim(),
        enabled: true,
        id: `${params.type}-${Date.now()}`,
        model: params.model.trim() || preset.defaultModel,
        name: params.name.trim() || preset.label,
        type: params.type
    };
}
function getProviderLabel(type) {
    return exports.AI_PROVIDER_PRESETS[type].label;
}
async function getMigratedGeminiProvider() {
    const legacyGemini = await (0, geminiSettings_1.getGeminiSettings)();
    return createDefaultGeminiProvider(legacyGemini.geminiApiKey, true, legacyGemini.geminiModel);
}
function parseProviders(value, fallbackGemini) {
    if (!value) {
        return [fallbackGemini];
    }
    try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) {
            return [fallbackGemini];
        }
        return parsed.map((provider) => restoreStoredProvider(provider, fallbackGemini));
    }
    catch {
        return [fallbackGemini];
    }
}
function ensureDefaultGeminiProvider(providers, fallbackGemini = createDefaultGeminiProvider()) {
    const defaultProvider = providers.find((provider) => provider.id === exports.DEFAULT_AI_PROVIDER_ID);
    const sanitizedProviders = providers.filter((provider) => provider.id !== exports.DEFAULT_AI_PROVIDER_ID);
    return [defaultProvider ?? fallbackGemini, ...sanitizedProviders];
}
function restoreStoredProvider(provider, fallbackGemini) {
    const type = normalizeProviderType(provider);
    const preset = exports.AI_PROVIDER_PRESETS[type];
    if (provider.id === exports.DEFAULT_AI_PROVIDER_ID) {
        return {
            ...fallbackGemini,
            ...provider,
            apiKey: provider.apiKey?.trim() || fallbackGemini.apiKey,
            enabled: true,
            model: provider.model?.trim() || fallbackGemini.model || geminiConfig_1.GEMINI_DEFAULT_CONFIG.model,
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
function prepareProviderForStorage(provider) {
    if (provider.id === exports.DEFAULT_AI_PROVIDER_ID && provider.apiKey === geminiConfig_1.GEMINI_DEFAULT_CONFIG.apiKey) {
        return {
            ...provider,
            apiKey: ''
        };
    }
    return provider;
}
function normalizeProviderType(provider) {
    const storedType = provider.type;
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
