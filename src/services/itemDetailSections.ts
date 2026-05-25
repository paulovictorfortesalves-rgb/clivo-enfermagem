import { ClinicalItem } from '../types/content';
import { VaccinationItem } from '../types/vaccination';

export type DetailBlock =
  | { kind: 'text'; text: string }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'table'; headers: string[]; rows: string[][]; caption?: string };

export type DetailSection = {
  title: string;
  body: string;
  blocks: DetailBlock[];
  tone?: 'default' | 'highlight' | 'accent' | 'success';
};

type ContentSections = Record<string, string>;

const typeLabels: Record<string, string> = {
  admissao: 'Admissão',
  alta: 'Alta',
  anotacao: 'Anotação',
  calculo: 'Cálculo',
  calculadora: 'Calculadora',
  consulta_rapida: 'Consulta rápida',
  escala: 'Escala',
  evolucao: 'Evolução',
  medicamento: 'Medicamento',
  modelo: 'Modelo',
  procedimento: 'Procedimento',
  protocolo: 'Protocolo'
};

export function buildItemDetailSections(item: ClinicalItem): DetailSection[] {
  const paragraphs = getParagraphs(item.content);
  const contentSections = parseContentSections(item.content);
  const contentType = normalizeKey(item.type);

  switch (contentType) {
    case 'admissao':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'highlight'),
        section(
          'Foco da avaliação',
          readSection(
            contentSections,
            ['Foco da avaliação', 'Foco da avaliacao', 'O que observar'],
            pick(paragraphs, 0, fallbackObservation(item))
          ),
          'accent'
        ),
        section(
          'O que verificar',
          readSection(contentSections, ['O que verificar', 'Checklist específico', 'Checklist especifico'], '')
        ),
        section('Sinais de alerta', readSection(contentSections, ['Sinais de alerta'], ''), 'accent'),
        section('Pontos de registro', readSection(contentSections, ['Pontos de registro'], modelStructure(item))),
        section('Estrutura do registro', readSection(contentSections, ['Estrutura do registro'], '')),
        section('Modelo base', readSection(contentSections, ['Modelo base'], modelTemplate(item)), 'highlight'),
        section('Versão curta', readSection(contentSections, ['Versão curta', 'Versao curta'], '')),
        section('Versão completa', readSection(contentSections, ['Versão completa', 'Versao completa'], '')),
        section('Campos preenchíveis', readSection(contentSections, ['Campos preenchíveis', 'Campos preenchiveis'], '')),
        section('Exemplo preenchido', readSection(contentSections, ['Exemplo preenchido'], '')),
        section('Referências', readSection(contentSections, ['Referências', 'Referencias'], '')),
        section(
          'Observações',
          readSection(
            contentSections,
            ['Observações', 'Observacoes'],
            'Conteúdo educacional. Seguir avaliação profissional, Processo de Enfermagem e protocolo institucional.'
          )
        ),
        section('Erros comuns', readSection(contentSections, ['Erros comuns'], commonModelErrors()))
      ]);

    case 'anotacao':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'highlight'),
        section(
          'Princípios de registro',
          readSection(
            contentSections,
            ['Princípios de registro', 'Principios de registro', 'O que observar', 'O que verificar', 'O que registrar', 'Pontos importantes para observar'],
            pick(paragraphs, 0, fallbackObservation(item))
          ),
          'accent'
        ),
        section('Campos essenciais', readSection(contentSections, ['Campos essenciais'], '')),
        section('Modelos de anotação', readSection(contentSections, ['Modelos de anotação', 'Modelos de anotacao', 'Modelo base'], modelTemplate(item)), 'highlight'),
        section('Orientações', readSection(contentSections, ['Orientações', 'Orientacoes'], '')),
        section('Alertas', readSection(contentSections, ['Alertas', 'Alerta'], ''), 'accent'),
        section('Sinais de alerta', readSection(contentSections, ['Sinais de alerta'], ''), 'accent'),
        section('Estrutura do registro', readSection(contentSections, ['Estrutura do registro'], modelStructure(item))),
        section('Versão curta', readSection(contentSections, ['Versão curta', 'Versao curta'], '')),
        section('Campos preenchíveis', readSection(contentSections, ['Campos preenchíveis', 'Campos preenchiveis'], '')),
        section('Exemplo preenchido', readSection(contentSections, ['Exemplo preenchido'], '')),
        section('Forma melhor de registrar', readSection(contentSections, ['Forma melhor de registrar'], '')),
        section('Referências', readSection(contentSections, ['Referências', 'Referencias'], '')),
        section(
          'Observações',
          readSection(
            contentSections,
            ['Observações', 'Observacoes'],
            'Conteúdo educacional. Registros devem seguir legislação profissional, protocolo institucional e orientação do enfermeiro responsável.'
          )
        ),
        section('Erros comuns', readSection(contentSections, ['Erros comuns'], commonModelErrors()))
      ]);

    case 'evolucao':
    case 'modelo':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'highlight'),
        section('O que observar', readSection(contentSections, ['O que observar'], pick(paragraphs, 0, fallbackObservation(item)))),
        section('Estrutura do registro', readSection(contentSections, ['Estrutura do registro'], modelStructure(item))),
        section('Modelo base', readSection(contentSections, ['Modelo base'], modelTemplate(item)), 'highlight'),
        section(
          'Exemplo preenchido',
          readSection(contentSections, ['Exemplo preenchido'], stripLead(paragraphs[1] ?? item.content, ['Modelo:', 'Registrar:']))
        ),
        section('Erros comuns', readSection(contentSections, ['Erros comuns'], commonModelErrors()))
      ]);

    case 'alta':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'highlight'),
        section(
          'Pontos essenciais',
          readSection(contentSections, ['Pontos essenciais', 'O que verificar', 'O que observar'], pick(paragraphs, 0, fallbackObservation(item)))
        ),
        section(
          'Orientações e segurança',
          readSection(contentSections, ['Orientações e segurança', 'Orientações', 'Segurança medicamentosa', 'Continuidade do cuidado'], ''),
          'success'
        ),
        section('Sinais de alerta', readSection(contentSections, ['Sinais de alerta'], ''), 'accent'),
        section('Estrutura do registro', readSection(contentSections, ['Estrutura do registro'], modelStructure(item))),
        section('Modelo base', readSection(contentSections, ['Modelo base'], modelTemplate(item)), 'highlight'),
        section('Versão curta', readSection(contentSections, ['Versão curta', 'Versao curta'], '')),
        section('Versão completa', readSection(contentSections, ['Versão completa', 'Versao completa'], '')),
        section('Campos preenchíveis', readSection(contentSections, ['Campos preenchíveis', 'Campos preenchiveis'], '')),
        section(
          'Exemplo preenchido',
          readSection(contentSections, ['Exemplo preenchido'], '')
        ),
        section('Referências', readSection(contentSections, ['Referências', 'Referencias'], '')),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], 'Conteúdo educacional. Seguir prescrição, avaliação profissional e protocolo institucional.')),
        section('Erros comuns', readSection(contentSections, ['Erros comuns'], ''))
      ]);

    case 'calculadora':
    case 'calculo':
      return compactSections([
        section('Para que serve', readSection(contentSections, ['Para que serve'], item.subtitle), 'highlight'),
        section('Fórmula', readSection(contentSections, ['Fórmula', 'Formula'], findParagraph(paragraphs, ['fórmula', 'formula', 'regra']) ?? pick(paragraphs, 0))),
        section('Campos de cálculo', readSection(contentSections, ['Campos de cálculo', 'Campos de calculo'], calculationFields(item))),
        section('Exemplo resolvido', readSection(contentSections, ['Exemplo resolvido'], findParagraph(paragraphs, ['exemplo']) ?? calculationExample(item))),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], calculationNotes(item, paragraphs)))
      ]);

    case 'medicamento':
      return compactSections([
        section('Nome', readSection(contentSections, ['Nome'], item.title), 'highlight'),
        section('Classe', readSection(contentSections, ['Classe'], 'Consulta prática de preparo, diluição e segurança medicamentosa. Confirmar a classe conforme prescrição, bula e padronização local.')),
        section('Apresentação', readSection(contentSections, ['Apresentação', 'Apresentacao'], 'Conferir apresentação, concentração, validade, lote, aspecto da solução e necessidade de reconstituição antes do preparo.')),
        section('Vias', readSection(contentSections, ['Vias'], 'Validar a via prescrita, compatibilidade com acesso disponível, tempo de infusão e necessidade de dupla checagem.')),
        section('Diluição', readSection(contentSections, ['Diluição', 'Diluicao'], pick(paragraphs, 0, 'Confirmar diluente, volume final, concentração e estabilidade conforme protocolo institucional.')), 'highlight'),
        section('Cuidados de enfermagem', readSection(contentSections, ['Cuidados de enfermagem'], pick(paragraphs, 1, medicationCareFallback()))),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], 'Em caso de dúvida, interromper o preparo e consultar prescrição, bula, farmacêutico ou protocolo institucional antes de administrar.'))
      ]);

    case 'procedimento':
      return compactSections([
        section('Indicação', readSection(contentSections, ['Indicação', 'Indicacao'], item.subtitle), 'highlight'),
        section('Materiais', readSection(contentSections, ['Materiais'], procedureMaterials())),
        section('Passo a passo', readSection(contentSections, ['Passo a passo'], item.content)),
        section('Cuidados', readSection(contentSections, ['Cuidados'], procedureCare())),
        section('Complicações', readSection(contentSections, ['Complicações', 'Complicacoes'], procedureComplications())),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], 'Adaptar à condição clínica, prescrição, protocolo do serviço e nível de competência permitido no estágio ou plantão.'))
      ]);

    case 'escala':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'accent'),
        section('Como aplicar', readSection(contentSections, ['Como aplicar'], scaleApplication(item, paragraphs)), 'success'),
        section('Interpretação', readSection(contentSections, ['Interpretação', 'Interpretacao'], scaleInterpretation(paragraphs)), 'highlight'),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], ''))
      ]);

    case 'protocolo':
      return compactSections([
        section('Quando usar', readSection(contentSections, ['Quando usar'], item.subtitle), 'highlight'),
        section('Conduta inicial', readSection(contentSections, ['Conduta inicial'], item.content)),
        section('Pontos de atenção', readSection(contentSections, ['Pontos de atenção', 'Pontos de atencao'], protocolAlerts())),
        section('Registro', readSection(contentSections, ['Registro'], 'Registrar sinais e sintomas, horário de início, condutas realizadas, resposta do paciente, comunicação à equipe e reavaliações.')),
        section('Observações', readSection(contentSections, ['Observações', 'Observacoes'], 'Usar como guia rápido e seguir o protocolo institucional vigente, prescrição e orientação da equipe responsável.'))
      ]);

    case 'consulta_rapida':
      return compactSections([
        section('Resumo', readSection(contentSections, ['Resumo'], item.subtitle), 'highlight'),
        section('Pontos essenciais', readSection(contentSections, ['Pontos essenciais'], item.content)),
        section('Atenção', readSection(contentSections, ['Atenção', 'Atencao'], 'Checar contexto clínico, identificação do paciente, prescrição, alergias, riscos e protocolo institucional antes de aplicar a informação.')),
        section('Registro', readSection(contentSections, ['Registro'], 'Quando gerar conduta ou orientação, registrar de forma objetiva o achado, a ação e a resposta observada.'))
      ]);

    case 'vacina': {
      try {
        const parsed = JSON.parse(item.content) as VaccinationItem;
        return compactSections([
          section('Para que serve', parsed.summary, 'highlight'),
          section('Doenças prevenidas', parsed.prevents && parsed.prevents.length > 0 ? parsed.prevents.map(p => `- ${p}`).join('\n') : undefined),
          section('Esquema recomendado', parsed.schedule),
          section('Doses recomendadas', parsed.doses),
          section('Via de administração', parsed.route),
          section('Local de aplicação', parsed.administrationSite),
          section('Cuidados de enfermagem', parsed.nursingCare && parsed.nursingCare.length > 0 ? parsed.nursingCare.map(c => `- ${c}`).join('\n') : undefined, 'success'),
          section('Eventos adversos comuns', parsed.commonAdverseEvents && parsed.commonAdverseEvents.length > 0 ? parsed.commonAdverseEvents.map(e => `- ${e}`).join('\n') : undefined, 'accent'),
          section('Contraindicações principais', parsed.contraindications && parsed.contraindications.length > 0 ? parsed.contraindications.map(c => `- ${c}`).join('\n') : undefined, 'accent'),
          section('Conduta em atraso vacinal', parsed.delayedScheduleGuidance)
        ]);
      } catch (e) {
        return compactSections([
          section('Resumo', item.subtitle, 'highlight'),
          section('Conteúdo', item.content),
          section('Observações', 'Erro ao processar dados detalhados da vacina.')
        ]);
      }
    }

    default:
      return compactSections([
        section('Resumo', item.subtitle, 'highlight'),
        section('Conteúdo', item.content),
        section('Observações', 'Conteúdo salvo localmente para consulta offline. Confirmar condutas com a rotina do serviço.')
      ]);
  }
}

export function getReadableContentType(type: string) {
  return typeLabels[normalizeKey(type)] ?? titleCase(type);
}

function section(title: string, body: string | undefined, tone: DetailSection['tone'] = 'default'): DetailSection {
  const trimmed = body?.trim() ?? '';
  return {
    body: trimmed,
    blocks: parseDetailBlocks(trimmed),
    title,
    tone
  };
}

export function parseDetailBlocks(body: string): DetailBlock[] {
  if (!body) {
    return [];
  }

  const blocks: DetailBlock[] = [];
  const lines = body.split('\n');
  let buffer: string[] = [];

  function flushTextBuffer() {
    const text = buffer.join('\n').trim();
    buffer = [];

    if (!text) {
      return;
    }

    const lines = text.split('\n').map((line) => line.trim());
    const allBullets = lines.length > 0 && lines.every((line) => line.startsWith('-') || line.startsWith('•'));

    if (allBullets) {
      blocks.push({
        items: lines.map((line) => line.replace(/^[-•]\s*/, '').trim()).filter(Boolean),
        kind: 'bullets'
      });
    } else {
      blocks.push({ kind: 'text', text });
    }
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const tableOpen = line.match(/^\[TABELA(?::\s*(.+))?\]\s*$/i);

    if (tableOpen) {
      flushTextBuffer();

      const caption = tableOpen[1]?.trim();
      const tableLines: string[] = [];
      i++;

      while (i < lines.length && !/^\[\/TABELA\]\s*$/i.test(lines[i])) {
        if (lines[i].trim().length > 0) {
          tableLines.push(lines[i]);
        }
        i++;
      }

      if (tableLines.length >= 2) {
        const headers = tableLines[0].split('|').map((cell) => cell.trim());
        const rows = tableLines.slice(1).map((row) => row.split('|').map((cell) => cell.trim()));
        blocks.push({ caption, headers, kind: 'table', rows });
      }

      i++;
      continue;
    }

    buffer.push(line);
    i++;
  }

  flushTextBuffer();
  return blocks;
}

function compactSections(sections: DetailSection[]) {
  return sections.filter((item) => item.body.length > 0);
}

function getParagraphs(content: string) {
  return content
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function parseContentSections(content: string): ContentSections {
  const sections: ContentSections = {};
  const lines = content.split('\n');
  let currentKey: string | null = null;
  let currentLines: string[] = [];

  function flush() {
    if (currentKey) {
      sections[currentKey] = currentLines.join('\n').trim();
    }
    currentKey = null;
    currentLines = [];
  }

  let inTable = false;

  for (const rawLine of lines) {
    const line = rawLine;

    if (/^\[TABELA(?::\s*.+)?\]\s*$/i.test(line)) {
      inTable = true;
      currentLines.push(line);
      continue;
    }

    if (/^\[\/TABELA\]\s*$/i.test(line)) {
      inTable = false;
      currentLines.push(line);
      continue;
    }

    if (inTable) {
      currentLines.push(line);
      continue;
    }

    const headerMatch = line.match(/^([A-Za-zÀ-ÿ][^:\n]{2,70}):\s*(.*)$/);
    const looksLikeHeader = headerMatch && !line.startsWith('-') && !line.startsWith('•');

    if (looksLikeHeader) {
      flush();
      const [, title, rest] = headerMatch;
      currentKey = normalizeKey(title);
      if (rest.trim()) {
        currentLines.push(rest.trim());
      }
    } else {
      currentLines.push(line);
    }
  }

  flush();
  return sections;
}

function readSection(
  sections: ContentSections,
  titles: string[],
  fallback = ''
) {
  for (const title of titles) {
    const content = sections[normalizeKey(title)];

    if (content) {
      return content;
    }
  }

  return fallback;
}

function pick(paragraphs: string[], index: number, fallback = '') {
  return paragraphs[index] ?? fallback;
}

function findParagraph(paragraphs: string[], terms: string[]) {
  return paragraphs.find((paragraph) => {
    const normalized = normalizeKey(paragraph);
    return terms.some((term) => normalized.includes(normalizeKey(term)));
  });
}

function normalizeKey(value: string) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[\/-]+/g, ' ')
    .replace(/\s+/g, '_');
}

function titleCase(value: string) {
  return value
    .replace(/[_-]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1).toLowerCase()}`)
    .join(' ');
}

function stripLead(value: string, leads: string[]) {
  return leads.reduce((text, lead) => {
    if (text.toLowerCase().startsWith(lead.toLowerCase())) {
      return text.slice(lead.length).trim();
    }

    return text;
  }, value.trim());
}

function fallbackObservation(item: ClinicalItem) {
  const profile = item.patient_profile ? ` do perfil ${item.patient_profile}` : '';
  return `Avaliar sinais objetivos${profile}, queixa principal, riscos, condutas realizadas e resposta às orientações.`;
}

function modelStructure(item: ClinicalItem) {
  const profile = item.patient_profile ?? 'paciente';

  return lines([
    `Identificação do ${profile} e contexto do atendimento.`,
    'Sinais vitais e achados relevantes.',
    'Avaliação de enfermagem com linguagem objetiva.',
    'Condutas, orientações e comunicação à equipe.',
    'Resposta do paciente e pendências para reavaliação.'
  ]);
}

function modelTemplate(item: ClinicalItem) {
  const profile = item.patient_profile ?? 'paciente';

  return lines([
    `[Data/hora] ${item.title}.`,
    `${profile} em acompanhamento, com avaliação realizada conforme rotina.`,
    'Achados: [descrever sinais, sintomas, riscos e evolução].',
    'Condutas/orientações: [descrever cuidados realizados e orientações].',
    'Plano: manter observação e reavaliar conforme necessidade.'
  ]);
}

function commonModelErrors() {
  return lines([
    'Registrar frases vagas sem achados objetivos.',
    'Omitir sinais vitais, dor, eliminações, risco de queda ou integridade da pele quando relevantes.',
    'Copiar modelo sem ajustar ao paciente real.',
    'Deixar de registrar orientação, comunicação à equipe ou resposta do paciente.'
  ]);
}

function calculationFields(item: ClinicalItem) {
  const searchBase = normalizeKey(`${item.title} ${item.tags}`);

  if (searchBase.includes('gotejamento')) {
    return lines([
      'Volume total prescrito em mL.',
      'Tempo total em minutos.',
      'Fator do equipo em gotas/mL.',
      'Resultado em gotas por minuto, com arredondamento conforme rotina.'
    ]);
  }

  if (searchBase.includes('dum') || searchBase.includes('dpp')) {
    return lines([
      'Data da última menstruação.',
      'Data de referência do atendimento.',
      'Semanas completas e dias restantes.',
      'DPP estimada, conferida com avaliação obstétrica quando disponível.'
    ]);
  }

  return lines([
    'Dados prescritos ou informados no atendimento.',
    'Unidade de medida correta.',
    'Fórmula validada pelo serviço.',
    'Resultado final e necessidade de conferência.'
  ]);
}

function calculationExample(item: ClinicalItem) {
  if (normalizeKey(item.title).includes('gotejamento')) {
    return 'Exemplo: 500 mL em 4 horas com equipo de 20 gotas/mL. Converter 4 horas para 240 minutos e calcular 500 x 20 / 240 = 41,6 gotas/min.';
  }

  return 'Preencha os campos, aplique a fórmula e confira se o resultado faz sentido para a prescrição e o contexto clínico.';
}

function calculationNotes(item: ClinicalItem, paragraphs: string[]) {
  const lastParagraph = paragraphs[paragraphs.length - 1];

  if (lastParagraph && !findParagraph([lastParagraph], ['fórmula', 'formula', 'exemplo'])) {
    return lastParagraph;
  }

  return `Conferir resultado, unidade e protocolo institucional antes de aplicar ${item.title.toLowerCase()} na assistência.`;
}

function medicationCareFallback() {
  return lines([
    'Confirmar paciente, medicamento, dose, via, horário e alergias.',
    'Checar compatibilidade, acesso, velocidade de infusão e necessidade de monitorização.',
    'Registrar preparo, administração, intercorrências e resposta do paciente.'
  ]);
}

function procedureMaterials() {
  return lines([
    'Prescrição ou indicação do procedimento.',
    'Equipamentos de proteção individual.',
    'Material limpo ou estéril conforme técnica.',
    'Identificação do paciente e insumos para descarte seguro.'
  ]);
}

function procedureCare() {
  return lines([
    'Explicar o procedimento e preservar privacidade.',
    'Higienizar mãos antes e após o cuidado.',
    'Observar dor, sangramento, reação local, tolerância e sinais de alerta.',
    'Registrar achados e comunicar intercorrências.'
  ]);
}

function procedureComplications() {
  return lines([
    'Dor intensa ou piora clínica durante o procedimento.',
    'Sangramento, reação local, infecção ou lesão de pele.',
    'Erro de técnica, material inadequado ou falha de identificação.',
    'Necessidade de interromper o procedimento e acionar a equipe.'
  ]);
}

function scaleApplication(item: ClinicalItem, paragraphs: string[]) {
  return pick(paragraphs, 0, 'Aplicar a escala conforme critérios definidos, registrar os componentes e reavaliar conforme risco.');
}

function scaleInterpretation(paragraphs: string[]) {
  return (
    findParagraph(paragraphs, ['quanto menor', 'pontuação total', 'pontuacao total', 'risco']) ??
    pick(paragraphs, 1, 'Interpretar a pontuação conforme protocolo institucional e condição clínica.')
  );
}

function protocolAlerts() {
  return lines([
    'Rebaixamento do nível de consciência, instabilidade ou piora rápida.',
    'Risco de broncoaspiração, queda, lesão ou reação adversa.',
    'Necessidade de acionar enfermeiro, médico ou equipe de resposta conforme rotina.',
    'Reavaliar após a conduta e documentar a resposta.'
  ]);
}

function lines(items: string[]) {
  return items.map((item) => `- ${item}`).join('\n');
}
