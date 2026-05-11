export const INITIAL_ASSISTANT_MESSAGE =
  'Olá, sou o Assistente Clivo. Posso ajudar com evoluções, escalas, cálculos e conteúdos do app. Me diga o que você precisa.';

export function generateLocalAssistantResponse(question: string) {
  return buildMockAnswer(question);
}

function buildMockAnswer(question: string) {
  const normalized = normalize(question);

  if (hasUrgencyTerms(normalized)) {
    return [
      'Se houver risco imediato, instabilidade, rebaixamento, dispneia, sangramento intenso, dor torácica, convulsão ou piora rápida, acione suporte profissional imediatamente.',
      '',
      'Use o app apenas como apoio de consulta. Priorize protocolo institucional e comunicação com enfermeiro/preceptor responsável.'
    ].join('\n');
  }

  if (includesAny(normalized, ['evolucao rn', 'evolucao de rn', 'recem nascido', 'recem-nascido'])) {
    return [
      'Para evolução de RN, avalie estado geral, coloração, respiração, alimentação, eliminações, coto umbilical, fontanelas, temperatura quando disponível e resposta ao manuseio.',
      '',
      'Registre achados objetivos e diferencie observação direta de relato do responsável.',
      '',
      'Consulte no app: Evoluções > RN.'
    ].join('\n');
  }

  if (includesAny(normalized, ['gotejamento', 'gotas', 'microgotas', 'macrogotas'])) {
    return [
      'Para gotejamento, informe volume, tempo e fator de gotas do equipo.',
      '',
      'Fórmula geral: gotas/min = volume em mL x fator do equipo / tempo em minutos.',
      '',
      'Consulte no app: Calculadoras > Cálculo de gotejamento.'
    ].join('\n');
  }

  if (includesAny(normalized, ['glasgow', 'escala de glasgow'])) {
    return [
      'A Escala de Glasgow avalia abertura ocular, resposta verbal e resposta motora.',
      '',
      'Some os três componentes e registre também cada item separadamente, por exemplo: O3 V4 M6 = 13.',
      '',
      'Consulte no app: Escalas > Glasgow.'
    ].join('\n');
  }

  if (includesAny(normalized, ['admissao gestante', 'admissao da gestante', 'gestante'])) {
    return [
      'Na admissão da gestante, registre queixa principal, DUM/IG/DPP, G/P/A, pré-natal, sinais vitais, dor, perdas vaginais, sangramento, contrações e movimentação fetal.',
      '',
      'Anote a fonte da idade gestacional e comunique achados de alerta conforme rotina.',
      '',
      'Consulte no app: Admissões > Gestante.'
    ].join('\n');
  }

  if (includesAny(normalized, ['intramuscular', 'administracao im', 'im'])) {
    return [
      'Na administração IM, confira paciente, medicamento, dose, via, horário, alergias, validade e aspecto do medicamento.',
      '',
      'Escolha o local conforme idade, volume, massa muscular, medicamento e protocolo institucional. Em dúvida, confirme com enfermeiro/preceptor responsável.',
      '',
      'Consulte no app: Procedimentos > Administração intramuscular.'
    ].join('\n');
  }

  if (includesAny(normalized, ['puerpera', 'puerperio', 'pos parto', 'pos-parto'])) {
    return [
      'Na puérpera, observe sinais vitais, dor, lóquios, involução uterina, ferida operatória ou episiotomia, mamas, pega, eliminações, deambulação e sinais de alerta.',
      '',
      'Registre quantidade, cor e odor dos lóquios, além da resposta às orientações.',
      '',
      'Consulte no app: Evoluções > Puérpera.'
    ].join('\n');
  }

  if (includesAny(normalized, ['medicamento', 'diluicao', 'diluir'])) {
    return [
      'Para medicamentos, confira prescrição, apresentação, via, diluente, compatibilidade, tempo de infusão, alergias e necessidade de dupla checagem.',
      '',
      'Não prepare nem administre se houver dúvida. Confirme bula, protocolo institucional, farmácia ou enfermeiro responsável.',
      '',
      'Consulte no app: Medicamentos > Diluição de medicamentos.'
    ].join('\n');
  }

  return fallbackResponse(question);
}

function fallbackResponse(question: string) {
  return [
    'Ainda não encontrei uma resposta exata para isso.',
    '',
    'Posso te ajudar buscando por evolução, admissão, alta, escala, cálculo, medicamento, procedimento ou protocolo.',
    '',
    `Você perguntou: "${question}".`
  ].join('\n');
}

function hasUrgencyTerms(value: string) {
  return includesAny(value, [
    'parada',
    'convulsao',
    'dispneia',
    'dor toracica',
    'sangramento intenso',
    'choque',
    'inconsciente',
    'rebaixamento',
    'emergencia',
    'urgencia',
    'grave',
    'cianose'
  ]);
}

function includesAny(value: string, terms: string[]) {
  return terms.some((term) => value.includes(term));
}

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
