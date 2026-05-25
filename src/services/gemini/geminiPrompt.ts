import type { GenerateGeminiContent } from './geminiService';
import type { AssistantMessage } from '../assistantService';
import { buildAirmedysKnowledgeContext } from '../../assistant/airmedysKnowledge';
import { AIRMEDYS_SYSTEM_PROMPT } from '../../assistant/airmedysSystemPrompt';

export const GEMINI_ASSISTANT_PROMPT = AIRMEDYS_SYSTEM_PROMPT;

type BuildGeminiPromptParams = {
  question: string;
  history?: AssistantMessage[];
  localContext?: string;
  localSources?: string[];
};

export function buildGeminiPrompt({
  localContext,
  localSources,
  history,
  question
}: BuildGeminiPromptParams): { systemInstruction: string; contents: GenerateGeminiContent[] } {
  const appKnowledgeContext = buildAirmedysKnowledgeContext(question);
  const sourcesText =
    localSources && localSources.length > 0
      ? localSources.map((source) => `- ${source}`).join('\n')
      : 'sem fontes locais';

  const systemInstruction = [
    'REGRAS DO ASSISTENTE:',
    GEMINI_ASSISTANT_PROMPT,
    '',
    'MAPA LOCAL DO APP CLIVO:',
    appKnowledgeContext,
    '',
    'RESPOSTA LOCAL/OFFLINE GERADA PELO APP:',
    localContext?.trim() || 'sem contexto local encontrado',
    '',
    'FONTES LOCAIS:',
    sourcesText,
    '',
    'TAREFA:',
    'Responda de forma curta, tecnica, segura e organizada para um app de enfermagem.',
    'Quando a pergunta envolver recurso existente no app, cite o caminho correto.',
    'Use formatacao Markdown simples (### para titulos, ** para negrito, - para listas) para organizar e destacar informacoes importantes de forma legivel.'
  ].join('\n');

  const contents: GenerateGeminiContent[] = [];

  if (history && history.length > 0) {
    history.forEach((msg) => {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    });
  }

  const lastContent = contents[contents.length - 1];
  if (!lastContent || lastContent.role !== 'user' || lastContent.parts[0].text !== question) {
    contents.push({
      role: 'user',
      parts: [{ text: question }]
    });
  }

  return { systemInstruction, contents };
}
