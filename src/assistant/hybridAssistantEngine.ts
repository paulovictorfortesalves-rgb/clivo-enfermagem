import { generateLocalAssistantResponse } from './localAssistantEngine';
import { buildGeminiPrompt } from '../services/gemini/geminiPrompt';
import { getGeminiSettings, isGeminiConfigured } from '../services/gemini/geminiSettings';
import { generateGeminiResponse } from '../services/gemini/geminiService';
import type { AssistantMessage } from '../services/assistantService';

type GenerateHybridAssistantResponseParams = {
  history: AssistantMessage[];
  question: string;
};

export async function generateHybridAssistantResponse({
  question
}: GenerateHybridAssistantResponseParams) {
  const localResponse = generateLocalAssistantResponse(question);
  const settings = await getGeminiSettings();

  if (!settings.geminiEnabled || !(await isGeminiConfigured())) {
    return localResponse;
  }

  try {
    const prompt = buildGeminiPrompt({
      localContext: localResponse || 'sem contexto local encontrado',
      localSources: [],
      question
    });

    return await generateGeminiResponse({
      apiKey: settings.geminiApiKey,
      model: settings.geminiModel,
      prompt
    });
  } catch {
    return localResponse;
  }
}
