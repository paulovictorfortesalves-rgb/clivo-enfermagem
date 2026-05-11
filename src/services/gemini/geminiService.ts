import {
  DEFAULT_GEMINI_MODEL,
  GeminiSettings,
  getGeminiSettings
} from './geminiSettings';

export type GenerateGeminiResponseParams = {
  apiKey?: string;
  model?: string;
  prompt: string;
};

type GeminiResponsePayload = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

export class GeminiServiceError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'GeminiServiceError';
    this.status = status;
  }
}

// Esta integração direta com API key é apenas para teste interno.
// Não publicar app de produção com chave embutida ou armazenada no cliente.
export async function generateGeminiResponse({
  apiKey,
  model,
  prompt
}: GenerateGeminiResponseParams) {
  const trimmedApiKey = apiKey?.trim();
  const selectedModel = model?.trim() || DEFAULT_GEMINI_MODEL;

  if (!trimmedApiKey) {
    throw new GeminiServiceError('Chave da API Gemini ausente.');
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        selectedModel
      )}:generateContent`,
      {
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ],
          generationConfig: {
            maxOutputTokens: 800,
            temperature: 0.4,
            topP: 0.9
          }
        }),
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': trimmedApiKey
        },
        method: 'POST'
      }
    );

    if (!response.ok) {
      throw new GeminiServiceError(getFriendlyGeminiError(response.status), response.status);
    }

    const data = (await response.json()) as GeminiResponsePayload;
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

    if (!text) {
      throw new GeminiServiceError('Resposta vazia do Gemini.');
    }

    return text;
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      throw error;
    }

    throw new GeminiServiceError('Sem conexão. Usando resposta local.');
  }
}

export async function testGeminiConnection(settings?: GeminiSettings) {
  const currentSettings = settings ?? (await getGeminiSettings());

  await generateGeminiResponse({
    apiKey: currentSettings.geminiApiKey,
    model: currentSettings.geminiModel,
    prompt: 'Responda apenas: conexão funcionando.'
  });
}

function getFriendlyGeminiError(status: number) {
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
