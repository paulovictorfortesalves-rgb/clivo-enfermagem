import {
  DEFAULT_GEMINI_MODEL,
  GeminiSettings,
  getGeminiSettings
} from './geminiSettings';

export type GenerateGeminiContent = {
  role: 'user' | 'model';
  parts: { text: string }[];
};

export type GenerateGeminiResponseParams = {
  apiKey?: string;
  model?: string;
  contents: GenerateGeminiContent[];
  systemInstruction?: string;
};

type GeminiResponsePayload = {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
};

type GeminiGenerationResult = {
  finishReason?: string;
  text: string;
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
  contents,
  systemInstruction
}: GenerateGeminiResponseParams) {
  const currentSettings = await getGeminiSettings();
  const trimmedApiKey = apiKey?.trim() || currentSettings.geminiApiKey.trim();
  const selectedModel =
    model?.trim() || currentSettings.geminiModel.trim() || DEFAULT_GEMINI_MODEL;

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
      } catch {
        return addMaxTokensNotice(firstResponse.text);
      }
    }

    return firstResponse.text;
  } catch (error) {
    if (error instanceof GeminiServiceError) {
      throw error;
    }

    throw new GeminiServiceError('Sem conexão. Usando resposta local.');
  }
}

async function requestGeminiContent({
  apiKey,
  model,
  contents,
  systemInstruction
}: Required<GenerateGeminiResponseParams>): Promise<GeminiGenerationResult> {
  const bodyPayload: any = {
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

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`,
    {
      body: JSON.stringify(bodyPayload),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      method: 'POST'
    }
  );

  if (!response.ok) {
    throw new GeminiServiceError(getFriendlyGeminiError(response.status), response.status);
  }

  const data = (await response.json()) as GeminiResponsePayload;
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

function buildShorterRetryContents(contents: GenerateGeminiContent[]): GenerateGeminiContent[] {
  const retryMessage = 'A resposta anterior ficou longa demais. Reescreva agora de forma objetiva, completa e curta. Use formatacao Markdown simples (### para titulos, ** para negrito, - para listas) para organizar o texto.';

  return [
    ...contents,
    {
      role: 'user',
      parts: [{ text: retryMessage }]
    }
  ];
}

function addMaxTokensNotice(text: string) {
  return [
    text.trim(),
    '',
    'Resposta resumida por limite de tamanho. Peça para continuar se precisar.'
  ].join('\n');
}

export async function testGeminiConnection(settings?: GeminiSettings) {
  const currentSettings = settings ?? (await getGeminiSettings());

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
