"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeminiServiceError = void 0;
exports.generateGeminiResponse = generateGeminiResponse;
exports.testGeminiConnection = testGeminiConnection;
const geminiSettings_1 = require("./geminiSettings");
class GeminiServiceError extends Error {
    status;
    constructor(message, status) {
        super(message);
        this.name = 'GeminiServiceError';
        this.status = status;
    }
}
exports.GeminiServiceError = GeminiServiceError;
// Esta integração direta com API key é apenas para teste interno.
// Não publicar app de produção com chave embutida ou armazenada no cliente.
async function generateGeminiResponse({ apiKey, model, contents, systemInstruction }) {
    const currentSettings = await (0, geminiSettings_1.getGeminiSettings)();
    const trimmedApiKey = apiKey?.trim() || currentSettings.geminiApiKey.trim();
    const selectedModel = model?.trim() || currentSettings.geminiModel.trim() || geminiSettings_1.DEFAULT_GEMINI_MODEL;
    if (!trimmedApiKey) {
        throw new GeminiServiceError('Chave da API Gemini ausente.');
    }
    try {
        const firstResponse = await requestGeminiContent({
            apiKey: trimmedApiKey,
            model: selectedModel,
            contents,
            systemInstruction: systemInstruction || ''
        });
        if (firstResponse.finishReason === 'MAX_TOKENS') {
            try {
                const shorterResponse = await requestGeminiContent({
                    apiKey: trimmedApiKey,
                    model: selectedModel,
                    contents: buildShorterRetryContents(contents),
                    systemInstruction: systemInstruction || ''
                });
                if (shorterResponse.finishReason !== 'MAX_TOKENS') {
                    return shorterResponse.text;
                }
                return addMaxTokensNotice(shorterResponse.text);
            }
            catch {
                return addMaxTokensNotice(firstResponse.text);
            }
        }
        return firstResponse.text;
    }
    catch (error) {
        if (error instanceof GeminiServiceError) {
            throw error;
        }
        throw new GeminiServiceError('Sem conexão. Usando resposta local.');
    }
}
async function requestGeminiContent({ apiKey, model, contents, systemInstruction }) {
    const bodyPayload = {
        contents,
        generationConfig: {
            maxOutputTokens: 1600,
            temperature: 0.3,
            topP: 0.85
        }
    };
    if (systemInstruction) {
        bodyPayload.systemInstruction = {
            parts: [{ text: systemInstruction }]
        };
    }
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
        body: JSON.stringify(bodyPayload),
        headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
        },
        method: 'POST'
    });
    if (!response.ok) {
        throw new GeminiServiceError(getFriendlyGeminiError(response.status), response.status);
    }
    const data = (await response.json());
    const candidate = data.candidates?.[0];
    const text = candidate?.content?.parts?.[0]?.text?.trim();
    if (!text) {
        throw new GeminiServiceError('Resposta vazia do Gemini.');
    }
    return {
        finishReason: candidate?.finishReason,
        text
    };
}
function buildShorterRetryContents(contents) {
    const retryMessage = 'A resposta anterior ficou longa demais. Reescreva agora de forma objetiva, completa e curta. Use formatacao Markdown simples (### para titulos, ** para negrito, - para listas) para organizar o texto.';
    return [
        ...contents,
        {
            role: 'user',
            parts: [{ text: retryMessage }]
        }
    ];
}
function addMaxTokensNotice(text) {
    return [
        text.trim(),
        '',
        'Resposta resumida por limite de tamanho. Peça para continuar se precisar.'
    ].join('\n');
}
async function testGeminiConnection(settings) {
    const currentSettings = settings ?? (await (0, geminiSettings_1.getGeminiSettings)());
    await generateGeminiResponse({
        apiKey: currentSettings.geminiApiKey,
        model: currentSettings.geminiModel,
        contents: [
            {
                role: 'user',
                parts: [{ text: 'Responda apenas: conexão funcionando.' }]
            }
        ]
    });
}
function getFriendlyGeminiError(status) {
    if (status === 400) {
        return 'Requisição inválida. Verifique o modelo configurado.';
    }
    if (status === 401 || status === 403) {
        return 'Chave inválida ou sem permissão.';
    }
    if (status === 429) {
        return 'Limite de uso atingido. Tente novamente mais tarde.';
    }
    if (status >= 500) {
        return 'Erro temporário no serviço Gemini.';
    }
    return 'Não foi possível conectar. Verifique a chave, modelo ou conexão com a internet.';
}
