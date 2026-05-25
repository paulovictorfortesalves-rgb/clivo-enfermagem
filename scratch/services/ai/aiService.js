"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiServiceError = void 0;
exports.generateAiResponse = generateAiResponse;
exports.testAiConnection = testAiConnection;
const aiSettings_1 = require("./aiSettings");
const geminiService_1 = require("../gemini/geminiService");
const PROVIDER_BASE_URLS = {
    groq: 'https://api.groq.com/openai/v1',
    openai: 'https://api.openai.com/v1',
    openrouter: 'https://openrouter.ai/api/v1'
};
class AiServiceError extends Error {
    status;
    constructor(message, status) {
        super(message);
        this.name = 'AiServiceError';
        this.status = status;
    }
}
exports.AiServiceError = AiServiceError;
async function generateAiResponse({ contents, provider, systemInstruction }) {
    const settings = provider ? undefined : await (0, aiSettings_1.getAiProviderSettings)();
    const activeProvider = provider ?? (settings ? (0, aiSettings_1.getActiveAiProvider)(settings) : undefined);
    if (!activeProvider || !(0, aiSettings_1.isProviderReady)(activeProvider)) {
        throw new AiServiceError('API de IA nao configurada.');
    }
    if (activeProvider.type === 'gemini') {
        return (0, geminiService_1.generateGeminiResponse)({
            apiKey: activeProvider.apiKey,
            contents,
            model: activeProvider.model,
            systemInstruction
        });
    }
    return generateOpenAiCompatibleResponse({
        contents,
        provider: activeProvider,
        systemInstruction
    });
}
async function testAiConnection(settings) {
    const currentSettings = settings ?? (await (0, aiSettings_1.getAiProviderSettings)());
    const activeProvider = (0, aiSettings_1.getActiveAiProvider)(currentSettings);
    await generateAiResponse({
        contents: [
            {
                role: 'user',
                parts: [{ text: 'Responda apenas: conexao funcionando.' }]
            }
        ],
        provider: activeProvider,
        systemInstruction: 'Responda em portugues do Brasil, de forma curta.'
    });
}
async function generateOpenAiCompatibleResponse({ contents, provider, systemInstruction }) {
    const baseUrl = getProviderBaseUrl(provider);
    const response = await fetch(`${baseUrl}/chat/completions`, {
        body: JSON.stringify({
            max_tokens: 1200,
            messages: buildOpenAiMessages(contents, systemInstruction),
            model: provider.model,
            temperature: 0.3
        }),
        headers: getProviderHeaders(provider),
        method: 'POST'
    });
    if (!response.ok) {
        throw new AiServiceError(getFriendlyOpenAiCompatibleError(response.status), response.status);
    }
    const data = (await response.json());
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) {
        throw new AiServiceError('Resposta vazia da API.');
    }
    return text;
}
function buildOpenAiMessages(contents, systemInstruction) {
    const messages = [];
    if (systemInstruction?.trim()) {
        messages.push({
            content: systemInstruction.trim(),
            role: 'system'
        });
    }
    contents.forEach((content) => {
        messages.push({
            content: content.parts.map((part) => part.text).join('\n').trim(),
            role: content.role === 'model' ? 'assistant' : 'user'
        });
    });
    return messages.filter((message) => message.content);
}
function getProviderBaseUrl(provider) {
    if (provider.type === 'groq') {
        return PROVIDER_BASE_URLS.groq;
    }
    if (provider.type === 'openrouter') {
        return PROVIDER_BASE_URLS.openrouter;
    }
    return PROVIDER_BASE_URLS.openai;
}
function getProviderHeaders(provider) {
    const headers = {
        Authorization: `Bearer ${provider.apiKey}`,
        'Content-Type': 'application/json'
    };
    if (provider.type === 'openrouter') {
        headers['HTTP-Referer'] = 'https://clivo-enfermagem.local';
        headers['X-Title'] = 'Clivo Enfermagem';
    }
    return headers;
}
function getFriendlyOpenAiCompatibleError(status) {
    if (status === 400) {
        return 'Requisicao invalida. Verifique o modelo escolhido.';
    }
    if (status === 401 || status === 403) {
        return 'Chave invalida ou sem permissao nessa API.';
    }
    if (status === 429) {
        return 'Limite de uso da API atingido.';
    }
    if (status >= 500) {
        return 'Erro temporario no provedor de IA.';
    }
    return 'Nao foi possivel conectar nessa API.';
}
