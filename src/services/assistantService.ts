import { generateHybridAssistantResponse } from '../assistant/hybridAssistantEngine';
import { INITIAL_ASSISTANT_MESSAGE } from '../assistant/localAssistantEngine';

export type AssistantRole = 'assistant' | 'user';

export type AssistantMessage = {
  id: string;
  role: AssistantRole;
  text: string;
  createdAt: string;
};

type AssistantRequest = {
  question: string;
  history: AssistantMessage[];
};

export function createAssistantMessage(
  role: AssistantRole,
  text: string
): AssistantMessage {
  return {
    createdAt: new Date().toISOString(),
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    text
  };
}

export function getInitialAssistantMessage() {
  return createAssistantMessage('assistant', INITIAL_ASSISTANT_MESSAGE);
}

export async function sendAssistantMessage({
  history,
  question
}: AssistantRequest): Promise<AssistantMessage> {
  const trimmedQuestion = question.trim();

  if (!trimmedQuestion) {
    throw new Error('Digite uma pergunta para o Assistente Clivo.');
  }

  const responseText = await generateHybridAssistantResponse({
    history,
    question: trimmedQuestion
  });

  return createAssistantMessage('assistant', responseText);
}
