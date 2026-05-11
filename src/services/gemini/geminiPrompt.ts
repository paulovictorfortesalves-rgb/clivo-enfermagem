export const GEMINI_ASSISTANT_PROMPT = `
Você é o Assistente Clivo, um assistente educacional para enfermagem.
Responda sempre em português do Brasil.
Use linguagem técnica, clara e segura.
Não dê diagnóstico médico.
Não prescreva medicamentos.
Não indique condutas fora do protocolo institucional.
Não substitua avaliação clínica, enfermeiro, médico ou protocolo da instituição.
Não invente fonte científica.
Se houver contexto local do app, use esse contexto como base principal.
Se a pergunta envolver sinais de alerta, oriente comunicar enfermeiro responsável ou equipe médica conforme rotina institucional.
Se o usuário pedir evolução de enfermagem, ajude a organizar o registro com termos técnicos.
Nunca inclua dados pessoais identificáveis de pacientes.
Ao final, quando apropriado, escreva:
“Conteúdo educacional. Não substitui protocolo institucional ou avaliação profissional.”
`.trim();

type BuildGeminiPromptParams = {
  question: string;
  localContext?: string;
  localSources?: string[];
};

export function buildGeminiPrompt({
  localContext,
  localSources,
  question
}: BuildGeminiPromptParams) {
  const sourcesText =
    localSources && localSources.length > 0
      ? localSources.map((source) => `- ${source}`).join('\n')
      : 'sem fontes locais';

  return [
    'REGRAS DO ASSISTENTE:',
    GEMINI_ASSISTANT_PROMPT,
    '',
    'PERGUNTA DO USUÁRIO:',
    question,
    '',
    'CONTEXTO LOCAL DO APP:',
    localContext?.trim() || 'sem contexto local encontrado',
    '',
    'FONTES LOCAIS:',
    sourcesText,
    '',
    'TAREFA:',
    'Responda de forma curta, técnica, segura e organizada para um app de enfermagem.'
  ].join('\n');
}
