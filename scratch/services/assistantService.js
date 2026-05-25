"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAssistantMessage = createAssistantMessage;
exports.getInitialAssistantMessage = getInitialAssistantMessage;
exports.sendAssistantMessage = sendAssistantMessage;
const hybridAssistantEngine_1 = require("../assistant/hybridAssistantEngine");
const localAssistantEngine_1 = require("../assistant/localAssistantEngine");
const cleanAssistantText_1 = require("../utils/cleanAssistantText");
function createAssistantMessage(role, text) {
    const messageText = role === 'assistant' ? (0, cleanAssistantText_1.cleanAssistantText)(text) : text;
    return {
        createdAt: new Date().toISOString(),
        id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        role,
        text: messageText
    };
}
function getInitialAssistantMessage() {
    return createAssistantMessage('assistant', localAssistantEngine_1.INITIAL_ASSISTANT_MESSAGE);
}
async function sendAssistantMessage({ history, question }) {
    const trimmedQuestion = question.trim();
    if (!trimmedQuestion) {
        throw new Error('Digite uma pergunta para o Assistente Clivo.');
    }
    const responseText = await (0, hybridAssistantEngine_1.generateHybridAssistantResponse)({
        history,
        question: trimmedQuestion
    });
    return createAssistantMessage('assistant', responseText);
}
