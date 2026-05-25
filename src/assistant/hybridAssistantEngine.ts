import {
  buildAirmedysOfflineFallbackResponse,
  generateLocalAssistantResponse,
  isGeneratedEvolutionResponse
} from './localAssistantEngine';
import { buildGeminiPrompt } from '../services/gemini/geminiPrompt';
import { generateAiResponse } from '../services/ai/aiService';
import { getAiProviderSettings, isAiProviderConfigured } from '../services/ai/aiSettings';
import type { AssistantMessage } from '../services/assistantService';
import { cleanAssistantText } from '../utils/cleanAssistantText';

type GenerateHybridAssistantResponseParams = {
  history: AssistantMessage[];
  question: string;
};

export async function generateHybridAssistantResponse({
  history,
  question
}: GenerateHybridAssistantResponseParams) {
  const localResponse = cleanAssistantText(generateLocalAssistantResponse(question, history));
  const settings = await getAiProviderSettings();

  if (isGeneratedEvolutionResponse(localResponse)) {
    return localResponse;
  }

  if (!settings.enabled || !(await isAiProviderConfigured())) {
    return localResponse;
  }

  try {
    const { contents, systemInstruction } = buildGeminiPrompt({
      localContext: localResponse,
      localSources: [],
      history,
      question
    });

    const aiResponse = await generateAiResponse({
      contents,
      systemInstruction
    });

    return cleanAssistantText(aiResponse) || localResponse;
  } catch {
    return cleanAssistantText(buildAirmedysOfflineFallbackResponse(localResponse));
  }
}
