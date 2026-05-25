import { VaccinationCalendarType, VaccinationTimelineItem } from '../types/vaccination';

export type VaccinationSummaryItem = {
  id: string;
  period: string;
  vaccines: {
    name: string;
    id?: string;
  }[];
  note: string;
};

export const vaccinationTimelines: Record<VaccinationCalendarType, VaccinationTimelineItem[]> = {
  crianca: [
    {
      id: 'time-crianca-ao-nascer',
      calendarType: 'crianca',
      ageLabel: 'Ao nascer',
      vaccines: [
        { id: 'vac-bcg', name: 'BCG', doseInfo: 'Dose única' },
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: 'Dose ao nascer' }
      ],
      notes: 'Aplicar preferencialmente ainda na maternidade nas primeiras 12 horas de vida.'
    },
    {
      id: 'time-crianca-2-meses',
      calendarType: 'crianca',
      ageLabel: '2 meses',
      vaccines: [
        { id: 'vac-penta', name: 'Pentavalente', doseInfo: '1ª dose' },
        { id: 'vac-vip', name: 'VIP', doseInfo: '1ª dose' },
        { id: 'vac-pneumo10', name: 'Pneumocócica 10-valente', doseInfo: '1ª dose' },
        { id: 'vac-rotavirus', name: 'Rotavírus', doseInfo: '1ª dose' }
      ],
      notes: 'Atenção aos limites de idade da vacina Rotavírus.'
    },
    {
      id: 'time-crianca-3-meses',
      calendarType: 'crianca',
      ageLabel: '3 meses',
      vaccines: [
        { id: 'vac-meningoc', name: 'Meningocócica C', doseInfo: '1ª dose' }
      ],
      notes: 'Prevenção de doença meningocócica invasiva por sorogrupo C.'
    },
    {
      id: 'time-crianca-4-meses',
      calendarType: 'crianca',
      ageLabel: '4 meses',
      vaccines: [
        { id: 'vac-penta', name: 'Pentavalente', doseInfo: '2ª dose' },
        { id: 'vac-vip', name: 'VIP', doseInfo: '2ª dose' },
        { id: 'vac-pneumo10', name: 'Pneumocócica 10-valente', doseInfo: '2ª dose' },
        { id: 'vac-rotavirus', name: 'Rotavírus', doseInfo: '2ª dose' }
      ]
    },
    {
      id: 'time-crianca-5-meses',
      calendarType: 'crianca',
      ageLabel: '5 meses',
      vaccines: [
        { id: 'vac-meningoc', name: 'Meningocócica C', doseInfo: '2ª dose' }
      ]
    },
    {
      id: 'time-crianca-6-meses',
      calendarType: 'crianca',
      ageLabel: '6 meses',
      vaccines: [
        { id: 'vac-penta', name: 'Pentavalente', doseInfo: '3ª dose' },
        { id: 'vac-vip', name: 'VIP', doseInfo: '3ª dose' }
      ]
    },
    {
      id: 'time-crianca-9-meses',
      calendarType: 'crianca',
      ageLabel: '9 meses',
      vaccines: [
        { id: 'vac-amarela', name: 'Febre amarela', doseInfo: '1ª dose' }
      ],
      notes: 'Dose inicial para residentes ou viajantes para áreas de recomendação.'
    },
    {
      id: 'time-crianca-12-meses',
      calendarType: 'crianca',
      ageLabel: '12 meses',
      vaccines: [
        { id: 'vac-triplice', name: 'Tríplice viral', doseInfo: '1ª dose' },
        { id: 'vac-pneumo10', name: 'Pneumocócica 10-valente reforço', doseInfo: 'Reforço' },
        { id: 'vac-meningoc', name: 'Meningocócica C reforço', doseInfo: 'Reforço' }
      ]
    },
    {
      id: 'time-crianca-15-meses',
      calendarType: 'crianca',
      ageLabel: '15 meses',
      vaccines: [
        { id: 'vac-dtp', name: 'DTP', doseInfo: '1º reforço' },
        { id: 'vac-vop', name: 'VOP', doseInfo: '1º reforço' },
        { id: 'vac-tetraviral', name: 'Tetra viral', doseInfo: 'Dose única' },
        { id: 'vac-hepa', name: 'Hepatite A', doseInfo: 'Dose única' }
      ]
    },
    {
      id: 'time-crianca-4-anos',
      calendarType: 'crianca',
      ageLabel: '4 anos',
      vaccines: [
        { id: 'vac-dtp', name: 'DTP', doseInfo: '2º reforço' },
        { id: 'vac-vop', name: 'VOP', doseInfo: '2º reforço' },
        { id: 'vac-amarela', name: 'Febre amarela', doseInfo: 'Reforço' },
        { id: 'vac-varicela', name: 'Varicela', doseInfo: 'Segunda dose' }
      ]
    }
  ],
  adolescente: [
    {
      id: 'time-adol-9-14',
      calendarType: 'adolescente',
      ageLabel: '9 a 14 anos',
      vaccines: [
        { id: 'vac-hpv', name: 'HPV', doseInfo: 'Dose única', tag: 'Rotina' },
        { id: 'vac-meningoacwy', name: 'Meningocócica ACWY', doseInfo: 'Reforço', tag: 'Rotina' }
      ],
      notes: 'A vacina HPV é administrada em dose única de acordo com as novas diretrizes do Ministério da Saúde.'
    },
    {
      id: 'time-adol-10-mais',
      calendarType: 'adolescente',
      ageLabel: 'A partir de 10 anos',
      vaccines: [
        { id: 'vac-dt', name: 'dT', doseInfo: 'Reforço a cada 10 anos', tag: 'Rotina' },
        { id: 'vac-amarela', name: 'Febre amarela', doseInfo: 'Se não vacinado anteriormente', tag: 'Atualização' },
        { id: 'vac-triplice', name: 'Tríplice viral', doseInfo: 'Se esquema incompleto', tag: 'Atualização' },
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: 'Se esquema incompleto', tag: 'Atualização' }
      ],
      notes: 'Avaliar histórico de doses anteriores e atualizar conforme necessidade.'
    },
    {
      id: 'time-adol-campanhas',
      calendarType: 'adolescente',
      ageLabel: 'Campanhas',
      vaccines: [
        { id: 'vac-influenza', name: 'Influenza', doseInfo: 'Anual (conforme grupo)', tag: 'Campanha' },
        { id: 'vac-covid', name: 'Covid-19', doseInfo: 'Conforme calendário vigente', tag: 'Campanha' }
      ]
    }
  ],
  adulto: [
    {
      id: 'time-adulto-20-59',
      calendarType: 'adulto',
      ageLabel: '20 a 59 anos',
      vaccines: [
        { id: 'vac-dt', name: 'dT', doseInfo: 'Reforço a cada 10 anos', tag: 'Rotina' },
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: 'Se esquema incompleto (3 doses)', tag: 'Atualização' },
        { id: 'vac-triplice', name: 'Tríplice viral', doseInfo: 'Se indicado conforme idade/histórico', tag: 'Atualização' },
        { id: 'vac-amarela', name: 'Febre amarela', doseInfo: 'Dose única se sem histórico', tag: 'Atualização' }
      ]
    },
    {
      id: 'time-adulto-campanhas',
      calendarType: 'adulto',
      ageLabel: 'Campanhas',
      vaccines: [
        { id: 'vac-influenza', name: 'Influenza', doseInfo: 'Anual (conforme grupo)', tag: 'Campanha' },
        { id: 'vac-covid', name: 'Covid-19', doseInfo: 'Conforme calendário vigente', tag: 'Campanha' }
      ]
    },
    {
      id: 'time-adulto-especiais',
      calendarType: 'adulto',
      ageLabel: 'Situações especiais',
      vaccines: [],
      notes: 'Considerar vacinação ocupacional (profissionais de saúde, etc.), viagens para áreas de risco e resgate em esquemas incompletos.'
    }
  ],
  idoso: [
    {
      id: 'time-idoso-60',
      calendarType: 'idoso',
      ageLabel: '60 anos ou mais',
      vaccines: [
        { id: 'vac-influenza', name: 'Influenza', doseInfo: 'Dose anual', tag: 'Campanha' },
        { id: 'vac-covid', name: 'Covid-19', doseInfo: 'Conforme calendário vigente', tag: 'Campanha' },
        { id: 'vac-dt', name: 'dT', doseInfo: 'Reforço a cada 10 anos', tag: 'Rotina' },
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: 'Se esquema incompleto', tag: 'Atualização' },
        { id: 'vac-pneumo10', name: 'Pneumocócica', doseInfo: 'Conforme indicação/grupo (Pneumo 23)', tag: 'Especial' },
        { id: 'vac-amarela', name: 'Febre amarela', doseInfo: 'Avaliar risco-benefício', tag: 'Especial' }
      ],
      notes: 'Avaliar comorbidades, histórico vacinal e acompanhar as campanhas anuais de imunização.'
    }
  ],
  gestante: [
    {
      id: 'time-gestante-prenatal',
      calendarType: 'gestante',
      ageLabel: 'Durante o pré-natal',
      vaccines: [
        { id: 'vac-dtpa', name: 'dTpa', doseInfo: 'A partir da 20ª semana de gestação', tag: 'Rotina' },
        { id: 'vac-influenza', name: 'Influenza', doseInfo: 'Campanha (qualquer idade gestacional)', tag: 'Campanha' },
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: 'Se esquema incompleto (3 doses)', tag: 'Atualização' },
        { id: 'vac-covid', name: 'Covid-19', doseInfo: 'Conforme calendário vigente', tag: 'Campanha' }
      ]
    },
    {
      id: 'time-gestante-incompleto',
      calendarType: 'gestante',
      ageLabel: 'Esquema antitetânico incompleto',
      vaccines: [
        { id: 'vac-dt', name: 'dT', doseInfo: 'Conforme histórico e intervalo', tag: 'Atualização' }
      ],
      notes: 'Vacinas de vírus vivos atenuados (como Tríplice Viral e Varicela) são contraindicadas na gestação. Atualizar esquema antes ou após a gestação quando necessário.'
    }
  ],
  'profissional-saude': [
    {
      id: 'time-prof-admissao',
      calendarType: 'profissional-saude',
      ageLabel: 'Admissão/rotina ocupacional',
      vaccines: [
        { id: 'vac-hepb', name: 'Hepatite B', doseInfo: '3 doses (esquema básico)', tag: 'Ocupacional' },
        { id: 'vac-dt', name: 'dT', doseInfo: 'Reforço a cada 10 anos', tag: 'Rotina' },
        { id: 'vac-triplice', name: 'Tríplice viral', doseInfo: '2 doses', tag: 'Ocupacional' },
        { id: 'vac-varicela', name: 'Varicela', doseInfo: '2 doses (conforme histórico)', tag: 'Ocupacional' },
        { id: 'vac-influenza', name: 'Influenza', doseInfo: 'Dose anual', tag: 'Campanha' },
        { id: 'vac-covid', name: 'Covid-19', doseInfo: 'Conforme calendário vigente', tag: 'Campanha' }
      ],
      notes: 'Verificar sorologia anti-HBs após a última dose de Hepatite B para comprovar imunização ocupacional.'
    }
  ],
  atrasadas: [
    {
      id: 'time-atraso-passo1',
      calendarType: 'atrasadas',
      ageLabel: '1. Avaliar cartão vacinal',
      vaccines: [],
      notes: 'Conferir registros válidos já efetuados, identificar doses ausentes e verificar a idade atual do paciente.'
    },
    {
      id: 'time-atraso-passo2',
      calendarType: 'atrasadas',
      ageLabel: '2. Não reiniciar esquema sem necessidade',
      vaccines: [],
      notes: 'Considerar doses já aplicadas anteriormente em qualquer tempo. Respeitar os intervalos mínimos entre as doses e completar o esquema pendente.'
    },
    {
      id: 'time-atraso-passo3',
      calendarType: 'atrasadas',
      ageLabel: '3. Definir vacinas prioritárias',
      vaccines: [],
      notes: 'Atualizar conforme a faixa etária atual do paciente, priorizando situações de risco epidemiológico, grupos especiais e campanhas vigentes.'
    },
    {
      id: 'time-atraso-passo4',
      calendarType: 'atrasadas',
      ageLabel: '4. Registrar e orientar retorno',
      vaccines: [],
      notes: 'Registrar todas as doses aplicadas em cartão e sistema, orientar sobre as próximas datas de retorno e reforçar a guarda segura do cartão vacinal.'
    }
  ]
};

export const vaccinationSummaries: Record<VaccinationCalendarType, VaccinationSummaryItem[]> = {
  crianca: [
    { id: 'sum-c-0', period: 'Ao nascer', vaccines: [{ name: 'BCG', id: 'vac-bcg' }, { name: 'Hepatite B', id: 'vac-hepb' }], note: 'Preferencialmente na maternidade' },
    { id: 'sum-c-2m', period: '2 meses', vaccines: [{ name: 'Pentavalente', id: 'vac-penta' }, { name: 'VIP', id: 'vac-vip' }, { name: 'Pneumo 10', id: 'vac-pneumo10' }, { name: 'Rotavírus', id: 'vac-rotavirus' }], note: 'Início do esquema infantil básico' },
    { id: 'sum-c-3m', period: '3 meses', vaccines: [{ name: 'Meningocócica C', id: 'vac-meningoc' }], note: 'Prevenção de meningite por sorogrupo C' },
    { id: 'sum-c-4m', period: '4 meses', vaccines: [{ name: 'Pentavalente', id: 'vac-penta' }, { name: 'VIP', id: 'vac-vip' }, { name: 'Pneumo 10', id: 'vac-pneumo10' }, { name: 'Rotavírus', id: 'vac-rotavirus' }], note: 'Segunda dose do esquema básico' },
    { id: 'sum-c-5m', period: '5 meses', vaccines: [{ name: 'Meningocócica C', id: 'vac-meningoc' }], note: 'Segunda dose da meningocócica C' },
    { id: 'sum-c-6m', period: '6 meses', vaccines: [{ name: 'Pentavalente', id: 'vac-penta' }, { name: 'VIP', id: 'vac-vip' }], note: 'Terceira dose do esquema básico' },
    { id: 'sum-c-9m', period: '9 meses', vaccines: [{ name: 'Febre amarela', id: 'vac-amarela' }], note: 'Para residentes ou viajantes para áreas recomendadas' },
    { id: 'sum-c-12m', period: '12 meses', vaccines: [{ name: 'Tríplice viral', id: 'vac-triplice' }, { name: 'Pneumo 10', id: 'vac-pneumo10' }, { name: 'Meningocócica C', id: 'vac-meningoc' }], note: 'Doses de reforço e primeira dose da tríplice' },
    { id: 'sum-c-15m', period: '15 meses', vaccines: [{ name: 'DTP', id: 'vac-dtp' }, { name: 'VOP', id: 'vac-vop' }, { name: 'Tetra viral', id: 'vac-tetraviral' }, { name: 'Hepatite A', id: 'vac-hepa' }], note: 'Primeiros reforços e vacina da Hepatite A' },
    { id: 'sum-c-4y', period: '4 anos', vaccines: [{ name: 'DTP', id: 'vac-dtp' }, { name: 'VOP', id: 'vac-vop' }, { name: 'Febre amarela', id: 'vac-amarela' }, { name: 'Varicela', id: 'vac-varicela' }], note: 'Segundos reforços e imunização infantil final' }
  ],
  adolescente: [
    { id: 'sum-a-9-14', period: '9 a 14 anos', vaccines: [{ name: 'HPV', id: 'vac-hpv' }, { name: 'Meningo ACWY', id: 'vac-meningoacwy' }], note: 'Dose única de HPV e reforço de Meningo ACWY' },
    { id: 'sum-a-10+', period: 'A partir de 10 anos', vaccines: [{ name: 'dT', id: 'vac-dt' }, { name: 'Febre Amarela', id: 'vac-amarela' }, { name: 'Tríplice Viral', id: 'vac-triplice' }, { name: 'Hepatite B', id: 'vac-hepb' }], note: 'Atualização e reforços de imunobiológicos em atraso' }
  ],
  adulto: [
    { id: 'sum-ad-20-59', period: '20 a 59 anos', vaccines: [{ name: 'dT', id: 'vac-dt' }, { name: 'Hepatite B', id: 'vac-hepb' }, { name: 'Tríplice Viral', id: 'vac-triplice' }, { name: 'Febre Amarela', id: 'vac-amarela' }], note: 'Manter reforço dT a cada 10 anos e esquemas completos' },
    { id: 'sum-ad-camp', period: 'Campanhas', vaccines: [{ name: 'Influenza', id: 'vac-influenza' }, { name: 'Covid-19', id: 'vac-covid' }], note: 'Conforme cronograma nacional' }
  ],
  idoso: [
    { id: 'sum-i-60+', period: '60 anos ou mais', vaccines: [{ name: 'Influenza', id: 'vac-influenza' }, { name: 'Covid-19', id: 'vac-covid' }, { name: 'dT', id: 'vac-dt' }], note: 'Foco na dose anual de Influenza e Covid-19' },
    { id: 'sum-i-risk', period: 'Grupo/Indicação', vaccines: [{ name: 'Pneumocócica', id: 'vac-pneumo10' }, { name: 'Hepatite B', id: 'vac-hepb' }, { name: 'Febre Amarela', id: 'vac-amarela' }], note: 'Avaliar risco ocupacional ou de comorbidade' }
  ],
  gestante: [
    { id: 'sum-g-prenatal', period: 'Pré-natal', vaccines: [{ name: 'dTpa', id: 'vac-dtpa' }, { name: 'Hepatite B', id: 'vac-hepb' }, { name: 'Influenza', id: 'vac-influenza' }, { name: 'Covid-19', id: 'vac-covid' }], note: 'dTpa a partir da 20ª semana; Influenza em qualquer período' },
    { id: 'sum-g-tetano', period: 'Esquema dT', vaccines: [{ name: 'dT', id: 'vac-dt' }], note: 'Completar esquema conforme histórico anterior' }
  ],
  'profissional-saude': [
    { id: 'sum-p-routine', period: 'Admissão/Rotina', vaccines: [{ name: 'Hepatite B', id: 'vac-hepb' }, { name: 'dT', id: 'vac-dt' }, { name: 'Tríplice Viral', id: 'vac-triplice' }, { name: 'Varicela', id: 'vac-varicela' }], note: 'Imunização ocupacional recomendada' },
    { id: 'sum-p-camp', period: 'Campanhas', vaccines: [{ name: 'Influenza', id: 'vac-influenza' }, { name: 'Covid-19', id: 'vac-covid' }], note: 'Manter proteção ativa' }
  ],
  atrasadas: [
    { id: 'sum-at-1', period: 'Avaliação', vaccines: [], note: 'Conferir histórico registrado' },
    { id: 'sum-at-2', period: 'Intervalos', vaccines: [], note: 'Respeitar prazos mínimos e não reiniciar esquema' },
    { id: 'sum-at-3', period: 'Resgate', vaccines: [], note: 'Atualizar conforme idade e prioridades' }
  ]
};

export const vaccinationGuidelines: Record<VaccinationCalendarType, string[]> = {
  crianca: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.'
  ],
  adolescente: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.'
  ],
  adulto: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.'
  ],
  idoso: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.'
  ],
  gestante: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.',
    'Verificar idade gestacional.',
    'Avaliar vacinas indicadas e contraindicadas na gestação.',
    'Registrar orientações no pré-natal.'
  ],
  'profissional-saude': [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.',
    'Avaliar risco ocupacional.',
    'Verificar histórico de Hepatite B e comprovação vacinal quando aplicável.',
    'Seguir protocolo institucional.'
  ],
  atrasadas: [
    'Conferir identificação do paciente.',
    'Avaliar cartão vacinal.',
    'Conferir vacina, dose, lote, validade, via e local de aplicação.',
    'Registrar no cartão e sistema.',
    'Orientar possíveis eventos adversos.',
    'Informar data de retorno.',
    'Encaminhar dúvidas/contraindicações para avaliação conforme protocolo.',
    'Não reiniciar esquema automaticamente.',
    'Completar conforme histórico, idade atual e intervalos mínimos.',
    'Registrar pendências e próximas doses.'
  ]
};
