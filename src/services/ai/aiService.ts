import {
  AiApiProvider,
  AiProviderSettings,
  getActiveAiProvider,
  getAiProviderSettings,
  isProviderReady
} from './aiSettings';
import { GenerateGeminiContent, generateGeminiResponse } from '../gemini/geminiService';

export type GenerateAiResponseParams = {
  contents: GenerateGeminiContent[];
  provider?: AiApiProvider;
  systemInstruction?: string;
};

type OpenAiCompatibleMessage = {
  content: string;
  role: 'assistant' | 'system' | 'user';
};

type OpenAiCompatibleResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
};

const PROVIDER_BASE_URLS = {
  groq: 'https://api.groq.com/openai/v1',
  openai: 'https://api.openai.com/v1',
  openrouter: 'https://openrouter.ai/api/v1'
};

export class AiServiceError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'AiServiceError';
    this.status = status;
  }
}

export async function generateAiResponse({
  contents,
  provider,
  systemInstruction
}: GenerateAiResponseParams) {
  const settings = provider ? undefined : await getAiProviderSettings();
  const activeProvider = provider ?? (settings ? getActiveAiProvider(settings) : undefined);

  if (!activeProvider || !isProviderReady(activeProvider)) {
    throw new AiServiceError('API de IA nao configurada.');
  }

  if (activeProvider.type === 'gemini') {
    return generateGeminiResponse({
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

export async function testAiConnection(settings?: AiProviderSettings) {
  const currentSettings = settings ?? (await getAiProviderSettings());
  const activeProvider = getActiveAiProvider(currentSettings);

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

async function generateOpenAiCompatibleResponse({
  contents,
  provider,
  systemInstruction
}: {
  contents: GenerateGeminiContent[];
  provider: AiApiProvider;
  systemInstruction?: string;
}) {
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

  const data = (await response.json()) as OpenAiCompatibleResponse;
  const text = data.choices?.[0]?.message?.content?.trim();

  if (!text) {
    throw new AiServiceError('Resposta vazia da API.');
  }

  return text;
}

function buildOpenAiMessages(
  contents: GenerateGeminiContent[],
  systemInstruction?: string
): OpenAiCompatibleMessage[] {
  const messages: OpenAiCompatibleMessage[] = [];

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

function getProviderBaseUrl(provider: AiApiProvider) {
  if (provider.type === 'groq') {
    return PROVIDER_BASE_URLS.groq;
  }

  if (provider.type === 'openrouter') {
    return PROVIDER_BASE_URLS.openrouter;
  }

  return PROVIDER_BASE_URLS.openai;
}

function getProviderHeaders(provider: AiApiProvider) {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${provider.apiKey}`,
    'Content-Type': 'application/json'
  };

  if (provider.type === 'openrouter') {
    headers['HTTP-Referer'] = 'https://clivo-enfermagem.local';
    headers['X-Title'] = 'Clivo Enfermagem';
  }

  return headers;
}

function getFriendlyOpenAiCompatibleError(status: number) {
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
