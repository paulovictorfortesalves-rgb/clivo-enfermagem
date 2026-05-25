"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateHybridAssistantResponse = generateHybridAssistantResponse;
const localAssistantEngine_1 = require("./localAssistantEngine");
const geminiPrompt_1 = require("../services/gemini/geminiPrompt");
const aiService_1 = require("../services/ai/aiService");
const aiSettings_1 = require("../services/ai/aiSettings");
const cleanAssistantText_1 = require("../utils/cleanAssistantText");
async function generateHybridAssistantResponse({ history, question }) {
    const localResponse = (0, cleanAssistantText_1.cleanAssistantText)((0, localAssistantEngine_1.generateLocalAssistantResponse)(question, history));
    const settings = await (0, aiSettings_1.getAiProviderSettings)();
    if ((0, localAssistantEngine_1.isGeneratedEvolutionResponse)(localResponse)) {
        return localResponse;
    }
    if (!settings.enabled || !(await (0, aiSettings_1.isAiProviderConfigured)())) {
        return localResponse;
    }
    try {
        const { contents, systemInstruction } = (0, geminiPrompt_1.buildGeminiPrompt)({
            localContext: localResponse,
            localSources: [],
            history,
            question
        });
        const aiResponse = await (0, aiService_1.generateAiResponse)({
            contents,
            systemInstruction
        });
        return (0, cleanAssistantText_1.cleanAssistantText)(aiResponse) || localResponse;
    }
    catch {
        return (0, cleanAssistantText_1.cleanAssistantText)((0, localAssistantEngine_1.buildAirmedysOfflineFallbackResponse)(localResponse));
    }
}
