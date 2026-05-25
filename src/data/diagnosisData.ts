export interface PossibleNursingDiagnosis {
  name: string;
  description: string;
  definingCharacteristics?: string[];
  relatedFactors?: string[];
  priority: 'Alta' | 'Média' | 'Baixa';
}

export interface RelatedClinicalItem {
  type: 'exam' | 'calculator' | 'procedure' | 'evolution' | 'medication' | 'protocol' | 'scale';
  label: string;
  targetId?: string;
}

export interface NursingClinicalProblem {
  id: string;
  title: string;
  system: string;
  shortDescription: string;
  tags: string[];
  whatToObserve: string[];
  warningSigns: string[];
  possibleNursingDiagnoses: PossibleNursingDiagnosis[];
  initialConducts: string[];
  monitoring: string[];
  urgentCommunication: string[];
  relatedItems: RelatedClinicalItem[];
  recordTemplate: string;
  sources: string[];
}

export interface ClinicalSystem {
  name: string;
  icon: string;
  problemCount: number;
  color: string;
  bgColor: string;
}

export const clinicalSystemsList: ClinicalSystem[] = [
  { name: 'Respiratório', icon: 'lungs', problemCount: 4, color: '#06B6D4', bgColor: '#ECFEFF' },
  { name: 'Cardiovascular', icon: 'heart', problemCount: 5, color: '#EF4444', bgColor: '#FEF2F2' },
  { name: 'Neurológico', icon: 'brain', problemCount: 4, color: '#8B5CF6', bgColor: '#F5F3FF' },
  { name: 'Gastrointestinal', icon: 'restaurant', problemCount: 4, color: '#F59E0B', bgColor: '#FEF3C7' },
  { name: 'Renal/Urinário', icon: 'water', problemCount: 4, color: '#3B82F6', bgColor: '#EFF6FF' },
  { name: 'Pele e Feridas', icon: 'shield', problemCount: 4, color: '#10B981', bgColor: '#ECFDF5' },
  { name: 'Metabólico', icon: 'flash', problemCount: 4, color: '#EC4899', bgColor: '#FDF2F8' },
  { name: 'Dor', icon: 'flame', problemCount: 3, color: '#F97316', bgColor: '#FFF7ED' },
  { name: 'Segurança do paciente', icon: 'alert-circle', problemCount: 4, color: '#64748B', bgColor: '#F8FAFC' },
  { name: 'Materno-infantil', icon: 'people', problemCount: 4, color: '#EC4899', bgColor: '#FFF5F7' }
];

export const nursingClinicalProblems: NursingClinicalProblem[] = [
  // ==================== RESPIRATÓRIO ====================
  {
    id: 'dispneia',
    title: 'Dispneia',
    system: 'Respiratório',
    shortDescription: 'Dificuldade respiratória relatada ou observada, podendo estar associada a alterações ventilatórias, oxigenação inadequada ou ansiedade.',
    tags: ['SatO₂', 'FR', 'Oxigenoterapia', 'Gasometria'],
    whatToObserve: [
      'Frequência respiratória (FR) e ritmo.',
      'Saturação periférica de O₂ (SatO₂).',
      'Uso de musculatura acessória e tiragem intercostal.',
      'Presença de cianose (central ou periférica) ou palidez.',
      'Padrão de fala (completa sentenças ou fala entrecortada).',
      'Ausculta pulmonar (presença de ruídos adventícios).',
      'Nível de ansiedade ou agitação associada.'
    ],
    warningSigns: [
      'SatO₂ persistentemente abaixo de 90% em ar ambiente.',
      'Uso acentuado de musculatura acessória (tiragem intercostal/diafragmática).',
      'Cianose de extremidades ou labial.',
      'Rebaixamento do nível de consciência ou agitação psicomotora súbita.',
      'Frequência respiratória > 30 irpm ou < 8 irpm.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Padrão respiratório ineficaz',
        description: 'Inspiração e/ou expiração que não proporciona ventilação adequada.',
        definingCharacteristics: ['Dispneia', 'Uso de musculatura acessória', 'Taquipneia'],
        relatedFactors: ['Fadiga muscular respiratória', 'Ansiedade', 'Dor'],
        priority: 'Alta'
      },
      {
        name: 'Troca de gases prejudicada',
        description: 'Excesso ou déficit na oxigenação e/ou na eliminação de dióxido de carbono na membrana alvéolo-capilar.',
        definingCharacteristics: ['Hipoxemia', 'Hipoxia', 'Confusão mental'],
        relatedFactors: ['Desequilíbrio na relação ventilação-perfusão', 'Mudanças na membrana alvéolo-capilar'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Posicionar o paciente em Fowler ou semi-Fowler (cabeceira elevada a 45° ou 90°).',
      'Avaliar imediatamente a SatO₂, FR e padrão respiratório.',
      'Afrouxar as roupas do paciente e garantir ambiente ventilado.',
      'Acalmar o paciente, orientando respirações calmas e profundas.',
      'Comunicar imediatamente o enfermeiro responsável ou equipe médica.'
    ],
    monitoring: [
      'Monitorar continuamente a saturação de oxigênio e frequência cardíaca.',
      'Reavaliar o padrão respiratório e expansibilidade torácica a cada 15-30 minutos.',
      'Avaliar nível de consciência e perfusão periférica.'
    ],
    urgentCommunication: [
      'SatO₂ < 90% mesmo com oferta de oxigênio.',
      'Cianose labial ou de extremidades.',
      'Esforço respiratório extremo com batimento de asas nasais.',
      'Torpor, confusão mental ou agitação extrema.',
      'Associação com dor torácica aguda.'
    ],
    relatedItems: [
      { type: 'exam', label: 'Gasometria Arterial', targetId: 'gasometria-arterial' },
      { type: 'calculator', label: 'Relação PaO2/FiO2', targetId: 'paO2-fiO2' },
      { type: 'procedure', label: 'Oxigenoterapia', targetId: 'oxigenoterapia' },
      { type: 'protocol', label: 'Protocolo de Insuficiência Respiratória', targetId: 'insuficiencia-respiratoria' }
    ],
    recordTemplate: 'Paciente apresenta dispneia [referida / observada], com frequência respiratória de ___ irpm, SatO₂ de ___% em [ar ambiente / sob oxigenoterapia a ___ L/min via ___]. Nota-se [uso / ausência] de musculatura acessória, cianose [presente em ___ / ausente]. Ausculta pulmonar revela [murmúrio vesicular universalmente audível / presença de ruídos adventícios do tipo ___]. Adotadas condutas: cabeceira elevada a ___°, [instalado / ajustado] suporte de O₂, comunicado enfermeiro/médico. Paciente segue sob monitorização contínua.',
    sources: ['NANDA-I 2021-2023', 'NIC (Classificação das Intervenções de Enfermagem)', 'Processo de Enfermagem Coren']
  },
  {
    id: 'saturacao-baixa',
    title: 'Saturação Baixa',
    system: 'Respiratório',
    shortDescription: 'Queda na saturação periférica de oxigênio (SatO₂ < 92% ou abaixo do basal do paciente crônico).',
    tags: ['Hipoxemia', 'Oxigênio', 'Oxímetro', 'Gasometria'],
    whatToObserve: [
      'Posicionamento correto do sensor do oxímetro de pulso.',
      'Perfusão periférica (extremidades frias ou esmalte podem falsear).',
      'Presença de cianose de extremidades ou labial.',
      'Sinais vitais (FR, FC, PA).',
      'Padrão ventilatório e nível de consciência.'
    ],
    warningSigns: [
      'SatO₂ < 85% persistente.',
      'Rebaixamento de consciência ou sonolência súbita.',
      'Bradipneia (< 10 irpm) com hipoxemia.',
      'Arritmia cardíaca ou taquicardia extrema associada.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Troca de gases prejudicada',
        description: 'Excesso ou déficit na oxigenação e/ou na eliminação de dióxido de carbono na membrana alvéolo-capilar.',
        definingCharacteristics: ['SatO₂ baixa', 'Cianose', 'Taquicardia'],
        relatedFactors: ['Desequilíbrio ventilação-perfusão'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Verificar o posicionamento do sensor e aquecer a extremidade se fria.',
      'Posicionar o paciente em Fowler ou semi-Fowler.',
      'Instalar oxigenoterapia conforme prescrição médica ou protocolo institucional (cateter nasal, máscara de venturi, etc.).',
      'Estimular tosse e respiração profunda.',
      'Comunicar a equipe médica/enfermeiro.'
    ],
    monitoring: [
      'Acompanhar curva e valor do oxímetro continuamente.',
      'Checar nível de consciência a cada hora ou conforme gravidade.',
      'Verificar estabilidade hemodinâmica.'
    ],
    urgentCommunication: [
      'SatO₂ refratária à oferta de oxigênio de alto fluxo.',
      'Parada respiratória iminente ou bradipneia grave.',
      'Instabilidade hemodinâmica associada (choque).'
    ],
    relatedItems: [
      { type: 'exam', label: 'Gasometria Arterial', targetId: 'gasometria-arterial' },
      { type: 'procedure', label: 'Oxigenoterapia', targetId: 'oxigenoterapia' }
    ],
    recordTemplate: 'Identificada SatO₂ de ___% em [ar ambiente / sob uso de ___]. Paciente encontra-se [lúcido / sonolento / confuso], apresentando extremidades [aquecidas e coradas / frias e cianóticas]. Frequência respiratória de ___ irpm. Ajustado posicionamento de cabeceira, [iniciada / aumentada] oferta de oxigênio para ___ [L/min ou %] via ___, resultando em elevação da SatO₂ para ___%. Comunicado enfermeiro. Mantido sob monitorização.',
    sources: ['Protocolo de Oxigenoterapia Seguro', 'NANDA-I 2021-2023']
  },
  {
    id: 'secrecao-vias-aereas',
    title: 'Secreção em Vias Aéreas',
    system: 'Respiratório',
    shortDescription: 'Presença de secreções abundantes ou espessas que dificultam a respiração e a permeabilidade das vias aéreas.',
    tags: ['Ausculta', 'Tosse', 'Aspiração', 'Procedimentos'],
    whatToObserve: [
      'Eficácia e frequência da tosse.',
      'Aspecto da secreção (cor, consistência, quantidade, odor).',
      'Ruídos respiratórios audíveis (estertores, roncos, sibilos).',
      'Esforço respiratório e SatO₂.'
    ],
    warningSigns: [
      'Sinais de obstrução de vias aéreas (estridor, ausência de murmúrio).',
      'Cianose labial ou de extremidades.',
      'Incapacidade de tossir ou expectorar com SatO₂ em queda.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Desobstrução ineficaz das vias aéreas',
        description: 'Incapacidade de eliminar secreções ou obstruções do trato respiratório para manter as vias aéreas desobstruídas.',
        definingCharacteristics: ['Tosse ineficaz', 'Ruídos adventícios', 'Secreção excessiva'],
        relatedFactors: ['Retenção de secreções', 'Via aérea artificial', 'Espasmo das vias aéreas'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Estimular a tosse eficaz e a hidratação oral (se não contraindicada).',
      'Realizar higiene oral e nasal.',
      'Elevar a cabeceira do leito.',
      'Realizar aspiração de vias aéreas (oral, nasal ou traqueal) se o paciente apresentar incapacidade de expectorar e sinais de acúmulo de secreção.',
      'Encaminhar para fisioterapia respiratória conforme indicação.'
    ],
    monitoring: [
      'Avaliar sons pulmonares antes e após a aspiração/tosse.',
      'Monitorar a saturação de O₂ e a frequência respiratória.',
      'Observar sinais de sangramento na mucosa oral/nasal pós-aspiração.'
    ],
    urgentCommunication: [
      'Obstrução total ou parcial grave de vias aéreas com estridor.',
      'Queda acentuada da SatO₂ não responsiva à aspiração.',
      'Broncoaspiração maciça observada.'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Aspiração de Vias Aéreas', targetId: 'aspiracao-vias-aereas' },
      { type: 'protocol', label: 'Protocolo de Aspiração Segura', targetId: 'aspiracao-segura' }
    ],
    recordTemplate: 'Paciente apresenta secreção pulmonar [abundante / moderada], de aspecto [mucoide / purulento / hemático], com [dificuldade / incapacidade] de expectorar voluntariamente. À ausculta pulmonar, observam-se [roncos / estertores subcrepitantes] difusos. Realizada [aspiração de vias aéreas via nasal/oral / aspiração traqueal] sob técnica asséptica, com saída de grande quantidade de secreção de aspecto ___. Pós-procedimento, paciente evolui com melhora do murmúrio vesicular, sem esforço respiratório evidente e SatO₂ de ___%.',
    sources: ['NIC - Intervenções de Enfermagem', 'Diretrizes de Aspiração Traqueal']
  },
  {
    id: 'risco-aspiracao',
    title: 'Risco de Aspiração',
    system: 'Respiratório',
    shortDescription: 'Vulnerabilidade à entrada de secreções gastrointestinais, orofaríngeas, sólidos ou líquidos nas vias traqueobrônquicas.',
    tags: ['Broncoaspiração', 'Sonda', 'Deglutição', 'Segurança'],
    whatToObserve: [
      'Nível de consciência (escala de Glasgow).',
      'Presença de reflexo de tosse e deglutição.',
      'Posicionamento de sondas alimentares (SNG/SNE/GTT), se houver.',
      'Aceitação da dieta por via oral e sinais de engasgo.'
    ],
    warningSigns: [
      'Tosse ou engasgo durante a deglutição de líquidos ou sólidos.',
      'Vômitos abundantes em paciente com nível de consciência rebaixado.',
      'Ruído de líquido na traqueia ("voz molhada") pós-alimentação.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de aspiração',
        description: 'Suscetibilidade à entrada de secreções gastrointestinais, secreções orofaríngeas, sólidos ou líquidos nas vias traqueobrônquicas.',
        definingCharacteristics: [],
        relatedFactors: ['Rebaixamento do nível de consciência', 'Presença de sonda enteral', 'Barreira à deglutição'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Manter a cabeceira elevada a pelo menos 30-45° durante a alimentação e por 30 minutos após.',
      'Em caso de sonda enteral, testar o posicionamento antes de infundir qualquer volume.',
      'Manter o kit de aspiração montado e testado à beira do leito.',
      'Se o paciente vomitar, posicioná-lo imediatamente em decúbito lateral e aspirar a cavidade oral.'
    ],
    monitoring: [
      'Verificar o resíduo gástrico em pacientes com dieta enteral conforme protocolo.',
      'Observar sinais de desconforto respiratório ou tosse após dietas.'
    ],
    urgentCommunication: [
      'Broncoaspiração evidente de dieta ou conteúdo gástrico.',
      'Cianose súbita, tosse produtiva com dieta e SatO₂ em queda pós-dieta.'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Passagem de Sonda Nasoenteral', targetId: 'passagem-sonda-nasoenteral' },
      { type: 'scale', label: 'Escala de Glasgow', targetId: 'glasgow' }
    ],
    recordTemplate: 'Identificado risco de aspiração devido a [rebaixamento de consciência / disfagia / uso de SNE]. Mantida cabeceira elevada a 45° durante a infusão da dieta enteral. [Realizado teste de posicionamento da sonda / Verificado resíduo gástrico de ___ mL]. Paciente tolerou o procedimento [sem intercorrências / apresentando tosse/engasgo, sendo suspensa a dieta temporariamente]. Kit de aspiração permanece montado e testado no leito.',
    sources: ['Protocolo de Prevenção de Broncoaspiração - EBSERH', 'NANDA-I']
  },

  // ==================== CARDIOVASCULAR ====================
  {
    id: 'dor-toracica',
    title: 'Dor Torácica',
    system: 'Cardiovascular',
    shortDescription: 'Dor ou desconforto na região do tórax, de início súbito ou progressivo, devendo sempre ser tratada como potencial emergência cardiovascular.',
    tags: ['Infarto', 'ECG', 'Angina', 'Urgência', 'Sinais Vitais'],
    whatToObserve: [
      'Características da dor (tipo: queimação, aperto, pontada; irradiação: MSE, mandíbula, dorso).',
      'Intensidade da dor (escala de 0 a 10).',
      'Presença de sintomas associados (sudorese fria, náusea, dispneia, palidez).',
      'Sinais vitais (foco em PA e FC).',
      'Histórico de cardiopatia e uso de nitratos.'
    ],
    warningSigns: [
      'Dor em aperto, de forte intensidade, irradiada para MSE ou mandíbula.',
      'Sudorese fria abundante e palidez cutânea.',
      'Instabilidade hemodinâmica (hipotensão ou choque associado).',
      'Dispneia importante ou SatO₂ < 90%.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor aguda',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial.',
        definingCharacteristics: ['Relato de dor', 'Comportamento expressivo', 'Alteração nos parâmetros vitais'],
        relatedFactors: ['Agentes lesivos biológicos (isquemia miocárdica)'],
        priority: 'Alta'
      },
      {
        name: 'Perfusão tissular cardiopulmonar ineficaz',
        description: 'Redução no fluxo sanguíneo que resulta em oxigenação celular inadequada do miocárdio.',
        definingCharacteristics: ['Dor torácica', 'Alterações no ECG', 'Dispneia'],
        relatedFactors: ['Redução do fluxo arterial coronariano'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Colocar o paciente em repouso absoluto no leito (minimizar consumo de O₂).',
      'Instalar oxigenoterapia se SatO₂ < 90% ou dispneia.',
      'Providenciar a realização imediata de Eletrocardiograma (ECG) de 12 derivações (meta: realizar e laudar em < 10 minutos).',
      'Puncionar acesso venoso periférico calibroso.',
      'Chamar o médico imediatamente e monitorizar os sinais vitais.'
    ],
    monitoring: [
      'Avaliar a dor a cada 5-10 minutos e após administração de medicações.',
      'Monitorar continuamente o traçado eletrocardiográfico (cardioscópio).'
    ],
    urgentCommunication: [
      'ECG com supra de segmento ST.',
      'Piora súbita da dor, síncope ou arritmia grave no cardioscópio.',
      'Instabilidade hemodinâmica progressiva (hipotensão/sudorese).'
    ],
    relatedItems: [
      { type: 'exam', label: 'Marcadores de Necrose Miocárdica', targetId: 'marcadores-cardiacos' },
      { type: 'scale', label: 'Escala Visual Analógica (EVA) da Dor', targetId: 'escala-dor' },
      { type: 'protocol', label: 'Protocolo de Dor Torácica (IAM)', targetId: 'iam-dor-toracica' }
    ],
    recordTemplate: 'Paciente refere dor torácica de início súbito, em [aperto / queimação / pontada], de intensidade ___ na escala de 0 a 10, com irradiação para [MSE / mandíbula / dorso / sem irradiação]. Apresenta-se [sudoreico e pálido / corado e calmo], associado a [dispneia / náusea / sem sintomas associados]. Sinais vitais: PA ___ mmHg, FC ___ bpm, SatO₂ ___%. Colocado em repouso no leito, instalado oxigênio a ___ L/min via ___, puncionado AVP em MSD, realizado ECG em ___ minutos e comunicado equipe médica. Segue sob monitorização.',
    sources: ['Diretriz da Sociedade Brasileira de Cardiologia sobre IAM', 'NANDA-I']
  },
  {
    id: 'hipotensao',
    title: 'Hipotensão',
    system: 'Cardiovascular',
    shortDescription: 'Queda nos níveis tensionais (geralmente PA Sistólica < 90 mmHg ou queda > 40 mmHg em relação ao valor habitual) com risco de hipoperfusão orgânica.',
    tags: ['Choque', 'Pressão Baixa', 'Sinais Vitais', 'Volume'],
    whatToObserve: [
      'Nível de consciência (tontura, sonolência, síncope).',
      'Perfusão periférica (tempo de enchimento capilar > 3s, extremidades frias/cianóticas).',
      'Débito urinário (oligúria).',
      'Presença de sangramentos ativos, diarreia ou vômitos abundantes.'
    ],
    warningSigns: [
      'PA sistólica persistentemente < 80 mmHg.',
      'Tempo de enchimento capilar (TEC) > 3 segundos.',
      'Rebaixamento de consciência ou confusão mental aguda.',
      'Taquicardia compensatória extrema.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Débito cardíaco diminuído',
        description: 'Volume de sangue bombeado pelo coração insuficiente para atender às demandas metabólicas corporais.',
        definingCharacteristics: ['Hipotensão', 'Taquicardia', 'Oligúria'],
        relatedFactors: ['Alteração na pré-carga', 'Alteração na contratilidade'],
        priority: 'Alta'
      },
      {
        name: 'Risco de perfusão tissular ineficaz',
        description: 'Vulnerabilidade à redução na circulação sanguínea capilar que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Hipovolemia', 'Disfunção cardíaca', 'Infecção sistêmica'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Posicionar o paciente em decúbito dorsal com elevação de membros inferiores (Trendelenburg), se não houver contraindicação (ex: insuficiência respiratória/ICC).',
      'Puncionar acesso venoso periférico calibroso.',
      'Suspender medicações anti-hipertensivas em infusão contínua.',
      'Preparar material para infusão de volume (cristaloides) ou drogas vasoativas conforme prescrição.',
      'Comunicar a equipe médica.'
    ],
    monitoring: [
      'Medir a PA a cada 5-15 minutos até a estabilização.',
      'Controlar rigorosamente o balanço hídrico e o débito urinário.'
    ],
    urgentCommunication: [
      'Hipotensão refratária à reposição volêmica rápida.',
      'Sinais evidentes de choque (TEC > 4s, pele fria, anúria).',
      'Parada cardiorrespiratória iminente.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Noradrenalina', targetId: 'noradrenalina' },
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' }
    ],
    recordTemplate: 'Identificada queda de pressão arterial com PA em ___ mmHg, associada a [tontura / sudorese / sonolência / sem queixas]. Apresenta perfusão periférica com TEC de ___ segundos, extremidades [frias / aquecidas]. Posicionado em decúbito dorsal com membros inferiores elevados. Puncionado acesso venoso periférico, infundido ___ mL de SF 0,9% conforme conduta médica. Após conduta, PA elevou para ___ mmHg. Comunicado equipe de plantão.',
    sources: ['Protocolo de Sepse / Sobrevivendo à Sepse', 'Diretrizes de Enfermagem em Terapia Intensiva']
  },
  {
    id: 'hipertensao',
    title: 'Hipertensão',
    system: 'Cardiovascular',
    shortDescription: 'Elevação aguda dos níveis tensionais (geralmente PA ≥ 180/120 mmHg), devendo diferenciar entre Urgência e Emergência Hipertensiva.',
    tags: ['Crise Hipertensiva', 'Pressão Alta', 'Cefaleia', 'Sintomas'],
    whatToObserve: [
      'Presença de sintomas de lesão de órgão-alvo (dor torácica, dispneia, déficit neurológico súbito, visão turva).',
      'Sintomas comuns associados (cefaleia, nucalgia, zumbido no ouvido, ansiedade).',
      'Histórico de hipertensão e adesão ao tratamento.',
      'Uso de drogas vasoativas ou estimulantes.'
    ],
    warningSigns: [
      'PA ≥ 180/120 mmHg associada a dor torácica ou dispneia.',
      'Presença de déficit neurológico agudo (desvio de rima, afasia, hemiparesia).',
      'Gestante com PA ≥ 140/90 mmHg associada a cefaleia/visão turva (sinal de pré-eclâmpsia).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de perfusão tissular cerebral ineficaz',
        description: 'Vulnerabilidade à redução na circulação sanguínea cerebral que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Hipertensão arterial sistêmica grave'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Colocar o paciente em repouso em ambiente calmo e silencioso.',
      'Manter a cabeceira elevada a 30-45°.',
      'Confirmar a medida da PA em ambos os membros com manguito adequado.',
      'Investigar dor ou ansiedade e tratar conforme prescrição (fatores que elevam a PA).',
      'Comunicar equipe médica conforme gravidade.'
    ],
    monitoring: [
      'Reavaliar a PA após 15-30 minutos de repouso e após administração de anti-hipertensivos.',
      'Monitorar nível de consciência e função motora básica.'
    ],
    urgentCommunication: [
      'Instalação de cefaleia súbita de forte intensidade, visão turva ou convulsão.',
      'Déficit motor ou de fala súbito.',
      'Dor torácica associada à crise hipertensiva.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Nitroprussiato de Sódio (Nipride)', targetId: 'nitroprussiato-sodio' },
      { type: 'medication', label: 'Captopril / Clonidina', targetId: 'captopril' }
    ],
    recordTemplate: 'Paciente apresenta elevação dos níveis tensionais com PA medida em ___ mmHg (Membro ___). Refere [cefaleia / nucalgia / visão turva / dor torácica / assintomático]. Orientado repouso em ambiente calmo com cabeceira elevada a 30°. Realizada nova verificação de PA após 20 minutos de repouso, resultando em PA ___ mmHg. [Administrada medicação ___ conforme prescrição / Comunicado médico de plantão]. Segue em observação.',
    sources: ['Diretrizes Brasileiras de Hipertensão Arterial - SBC', 'NANDA-I']
  },
  {
    id: 'edema',
    title: 'Edema',
    system: 'Cardiovascular',
    shortDescription: 'Acúmulo anormal de líquido nos tecidos intersticiais, podendo ser localizado ou generalizado (anasarca).',
    tags: ['Retenção Hídrica', 'Fcac', 'Sinal de Cacifo', 'Pele'],
    whatToObserve: [
      'Localização e simetria do edema (bilateral em MMII sugere ICC/renal; unilateral sugere TVP).',
      'Intensidade do edema (sinal de Godet/Cacifo de + a ++++).',
      'Presença de dor, calor ou rubor no membro edemaciado.',
      'Sinais de congestão pulmonar (tosse, dispneia, estertores crepitantes).',
      'Peso diário e balanço hídrico.'
    ],
    warningSigns: [
      'Instalação de edema agudo de membros inferiores unilateral associado a dor e calor (sinal de TVP).',
      'Edema associado a dispneia súbita em repouso e tosse com secreção rósea (edema agudo de pulmão).',
      'Anasarca acompanhada de oligúria extrema.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Volume de líquidos excessivo',
        description: 'Retenção aumentada de líquidos isotônicos.',
        definingCharacteristics: ['Edema', 'Balanço hídrico positivo', 'Ganho de peso rápido'],
        relatedFactors: ['Comprometimento dos mecanismos reguladores (cardíaco/renal/hepático)'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Elevar os membros edemaciados se não houver contraindicação (ex: ICC grave).',
      'Evitar garroteamento ou punções venosas no membro afetado.',
      'Avaliar e registrar o Sinal de Godet/Cacifo e a integridade da pele.',
      'Controlar rigorosamente a ingesta hídrica conforme restrição prescrita.'
    ],
    monitoring: [
      'Realizar balanço hídrico rigoroso.',
      'Pesar o paciente diariamente em jejum.',
      'Inspecionar diariamente a pele sobre o edema para identificar sinais de lesão ou dermatite.'
    ],
    urgentCommunication: [
      'Associação do edema com dispneia importante e estertores pulmonares.',
      'Edema de início súbito unilateral com dor intensa em panturrilha.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' },
      { type: 'medication', label: 'Furosemida', targetId: 'furosemida' }
    ],
    recordTemplate: 'Paciente apresenta edema em [membros inferiores / sacral / anasarca], de aspecto [simétrico / assimétrico], classificado em +___/++++ no teste do cacifo (Godet). Pele adjacente encontra-se [íntegra / ressecada / com lesões]. [Refere dor / Não refere dor] à palpação do membro. Realizada elevação de MMII a ___°, orientado cuidados com a pele e iniciado balanço hídrico rigoroso conforme protocolo.',
    sources: ['Semiologia de Enfermagem', 'Classificação diagnóstica NANDA-I']
  },
  {
    id: 'taquicardia',
    title: 'Taquicardia',
    system: 'Cardiovascular',
    shortDescription: 'Elevação da frequência cardíaca acima de 100 batimentos por minuto (bpm) em adultos, necessitando avaliar estabilidade clínica.',
    tags: ['Arritmia', 'FC', 'Sinais Vitais', 'Cardioscópio'],
    whatToObserve: [
      'Frequência cardíaca exata e ritmo (regular ou irregular).',
      'Nível de ansiedade, dor, febre ou desidratação (causas de taquicardia sinusal).',
      'Presença de sintomas de instabilidade (dor torácica, dispneia, hipotensão, síncope).',
      'Traçado eletrocardiográfico (cardioscópio ou ECG).'
    ],
    warningSigns: [
      'Frequência cardíaca > 150 bpm.',
      'Taquicardia associada a PA sistólica < 90 mmHg (instabilidade).',
      'Dor torácica anginosa ou dispneia intensa associada.',
      'Rebaixamento do nível de consciência.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Débito cardíaco diminuído',
        description: 'Volume de sangue bombeado pelo coração insuficiente para atender às demandas metabólicas corporais.',
        definingCharacteristics: ['Taquicardia', 'Hipotensão', 'Arritmias'],
        relatedFactors: ['Alteração na frequência cardíaca / ritmo'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Colocar o paciente em repouso no leito.',
      'Monitorizar o paciente no cardioscópio e verificar a PA e a SatO₂.',
      'Realizar ECG de 12 derivações se solicitado ou indicado.',
      'Puncionar acesso venoso periférico calibroso.',
      'Comunicar imediatamente a equipe médica, detalhando os sinais vitais.'
    ],
    monitoring: [
      'Monitorar continuamente a FC e o ritmo cardíaco.',
      'Reavaliar a PA a cada 5-10 minutos em caso de taquicardia instável.'
    ],
    urgentCommunication: [
      'Taquicardia com sintomas de instabilidade hemodinâmica (hipotensão/choque).',
      'Taquicardia ventricular ou fibrilação atrial aguda com resposta ventricular rápida no cardioscópio.'
    ],
    relatedItems: [
      { type: 'exam', label: 'Eletrocardiograma (ECG)', targetId: 'ecg' },
      { type: 'medication', label: 'Amiodarona / Metoprolol', targetId: 'amiodarona' },
      { type: 'protocol', label: 'Protocolo de Taquiarritmias (ACLS)', targetId: 'acls-taquiarritmia' }
    ],
    recordTemplate: 'Paciente apresenta taquicardia com FC aferida em ___ bpm, ritmo [regular / irregular] verificado em [pulso periférico / cardioscópio]. Apresenta-se [estável / instável], referindo [palpitações / dor torácica / dispneia / tontura / assintomático]. Sinais vitais: PA ___ mmHg, SatO₂ ___%. Colocado em repouso no leito, instalado monitorização contínua e comunicado médico. Realizado ECG de 12 derivações que revela ___.',
    sources: ['Diretrizes ACLS (Suporte Avançado de Vida em Cardiologia)', 'NANDA-I']
  },

  // ==================== NEUROLÓGICO ====================
  {
    id: 'confusao-mental',
    title: 'Confusão Mental',
    system: 'Neurológico',
    shortDescription: 'Alteração aguda ou subaguda no nível de atenção, cognição e orientação do paciente, muito comum em idosos internados (Delirium).',
    tags: ['Delirium', 'Glasgow', 'Cognição', 'Segurança'],
    whatToObserve: [
      'Orientação em tempo e espaço.',
      'Flutuação do estado mental ao longo do dia.',
      'Presença de alucinações visuais ou auditivas.',
      'Sinais de infecção oculta (ex: ITU silenciosa em idosos, pneumonia).',
      'Nível de hidratação e exames de eletrólitos (sódio/potássio).',
      'Glicemia capilar (hipoglicemia pode simular confusão).'
    ],
    warningSigns: [
      'Confusão mental de início súbito (sinal de AVC ou infecção grave).',
      'Agitação psicomotora extrema com risco de queda ou perda de dispositivos invasivos.',
      'Associação com febre alta ou rigidez de nuca.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Confusão aguda',
        description: 'Início abrupto de distúrbios flutuantes reversíveis na consciência, atenção, cognição e percepção.',
        definingCharacteristics: ['Flutuação cognitiva', 'Desorientação', 'Agitação'],
        relatedFactors: ['Delirium', 'Idade avançada', 'Infecção', 'Alteração metabólica'],
        priority: 'Alta'
      },
      {
        name: 'Risco de trauma',
        description: 'Vulnerabilidade à lesão física acidental devido a condições ambientais ou do próprio indivíduo.',
        definingCharacteristics: [],
        relatedFactors: ['Confusão mental', 'Ambiente desconhecido'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Verificar imediatamente a glicemia capilar (HGT) para afastar hipoglicemia.',
      'Manter grades do leito elevadas para segurança física.',
      'Promover orientação temporal/espacial (manter relógio, calendário visível, comunicar o que está sendo feito).',
      'Estimular a presença de um acompanhante familiar familiarizado com o paciente.',
      'Comunicar equipe médica para investigar causas orgânicas.'
    ],
    monitoring: [
      'Avaliar o nível de consciência e agitação a cada turno ou conforme flutuação.',
      'Monitorar a ingesta hídrica e padrão de eliminação urinária.'
    ],
    urgentCommunication: [
      'Início súbito de desorientação acompanhado de assimetria facial ou fraqueza motora unilateral (sinal de AVC).',
      'Agitação incontrolável que coloca em risco a integridade física do paciente e da equipe.'
    ],
    relatedItems: [
      { type: 'scale', label: 'CAM-ICU / Escala de Confusion Assessment Method', targetId: 'cam-icu' },
      { type: 'scale', label: 'Escala de Glasgow', targetId: 'glasgow' },
      { type: 'exam', label: 'Glicemia Capilar', targetId: 'glicemia-capilar' }
    ],
    recordTemplate: 'Paciente apresenta quadro de confusão mental [aguda / flutuante], desorientado em [tempo / espaço / tempo e espaço], com fala [incoerente / lentificada]. [Apresenta / Não apresenta] agitação psicomotora. Glicemia capilar realizada com resultado de ___ mg/dL. Adotadas medidas de segurança: grades do leito elevadas, orientado acompanhante e mantido ambiente calmo. Comunicado enfermeiro e equipe médica para avaliação clínica.',
    sources: ['NANDA-I 2021-2023', 'Diretriz de Prevenção e Manejo do Delirium']
  },
  {
    id: 'rebaixamento-consciencia',
    title: 'Rebaixamento do Nível de Consciência',
    system: 'Neurológico',
    shortDescription: 'Diminuição do estado de alerta e resposta a estímulos externos, variando de sonolência à escala de coma profunda.',
    tags: ['Escala de Glasgow', 'Coma', 'Pupilas', 'AVC', 'Urgência'],
    whatToObserve: [
      'Escala de Coma de Glasgow (abertura ocular, resposta verbal, resposta motora, reatividade pupilar).',
      'Padrão pupilar (tamanho: isocóricas, anisocóricas, midriáticas; fotorreatividade).',
      'Padrão respiratório (respiração irregular ou bradipneia).',
      'Padrão de fala e resposta a estímulo doloroso, se necessário.',
      'Glicemia capilar.'
    ],
    warningSigns: [
      'Queda repentina de ≥ 2 pontos na Escala de Glasgow.',
      'Pupilas anisocóricas (sinal de herniação cerebral) ou midriáticas bilaterais sem fotorreação.',
      'Incapacidade de proteger vias aéreas (Glasgow ≤ 8).',
      'Bradipneia com padrão ventilatório instável.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Capacidade adaptativa intracraniana diminuída',
        description: 'Comprometimento dos mecanismos de compensação dinâmica do cérebro.',
        definingCharacteristics: ['Redução no Glasgow', 'Alterações pupilares', 'Bradicardia e hipertensão (tríade de Cushing)'],
        relatedFactors: ['Lesão cerebral estrutural', 'Edema cerebral', 'TCE'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Verificar glicemia capilar imediatamente (excluir coma hipoglicêmico).',
      'Manter cabeceira elevada a 30° (se não houver suspeita de trauma cervical).',
      'Manter vias aéreas pérvias (se Glasgow ≤ 8, preparar material para intubação orotraqueal de emergência).',
      'Puncionar AVP calibroso.',
      'Chamar o médico imediatamente.'
    ],
    monitoring: [
      'Avaliar a Escala de Glasgow e pupilas a cada 15-30 minutos na fase crítica.',
      'Monitorar continuamente a saturação de O₂ e a frequência respiratória.'
    ],
    urgentCommunication: [
      'Anisocoria pupilar súbita.',
      'Queda de pontuação de Glasgow associada à Tríade de Cushing (Hipertensão, Bradicardia e Bradipneia).',
      'Parada respiratória ou convulsão associada.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de Coma de Glasgow', targetId: 'glasgow' },
      { type: 'exam', label: 'Glicemia Capilar', targetId: 'glicemia' },
      { type: 'protocol', label: 'Protocolo de AVC / Escala de NIHSS', targetId: 'nihss-avc' }
    ],
    recordTemplate: 'Paciente apresenta rebaixamento do nível de consciência, avaliado pela Escala de Glasgow com pontuação total de ___ (Abertura Ocular: ___, Resposta Verbal: ___, Resposta Motora: ___, Pupilas: ___). Pupilas encontram-se [isocóricas e fotorreagentes / anisocóricas / midriáticas]. Glicemia capilar de ___ mg/dL. Mantido cabeceira a 30°, vias aéreas livres. Acionada equipe médica de urgência e preparado carrinho de emergência.',
    sources: ['Diretrizes sobre Escala de Coma de Glasgow atualizada', 'NANDA-I']
  },
  {
    id: 'risco-convulsao',
    title: 'Risco de Convulsão',
    system: 'Neurológico',
    shortDescription: 'Vulnerabilidade à ocorrência de crises convulsivas decorrentes de lesões cerebrais, febre alta, distúrbios metabólicos ou epilepsia.',
    tags: ['Crise Convulsiva', 'Segurança', 'Epilepsia', 'Higiene'],
    whatToObserve: [
      'Histórico clínico de epilepsia ou crises convulsivas prévias.',
      'Temperatura corporal (foco em febre alta/hipertermia, principalmente em pediatria).',
      'Alterações neurológicas precursoras (auras, tremores localizados).',
      'Uso correto e horário de medicações anticonvulsivantes.'
    ],
    warningSigns: [
      'Febre > 39°C associada a tremores ou abalos musculares.',
      'Relato de aura (alucinação visual/olfativa precognitiva).',
      'Pico hipertensivo em gestante (sinal de iminência de eclampsia).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de lesão',
        description: 'Vulnerabilidade à lesão física devido a condições externas ou do próprio indivíduo.',
        definingCharacteristics: [],
        relatedFactors: ['Atividade convulsiva', 'Perda de controle motor'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Proteger o leito com grades acolchoadas (ou cobertor) para evitar traumas.',
      'Manter o kit de aspiração e cânula de Guedel à beira do leito.',
      'Durante uma crise: deitar o paciente de lado (decúbito lateral) para evitar aspiração, proteger a cabeça, NÃO introduzir nada na boca e cronometrar a duração da crise.',
      'Administrar antitérmicos e medidas físicas se a causa for febre.'
    ],
    monitoring: [
      'Monitorar a temperatura corporal e nível de alerta a cada turno.',
      'Garantir a infusão e dose correta de anticonvulsivantes prescritos.'
    ],
    urgentCommunication: [
      'Instalação de crise convulsiva com duração > 5 minutos ou crises repetidas sem recuperação de consciência (Estado de Mal Epiléptico).',
      'Convulsão em gestante (eclâmpsia).'
    ],
    relatedItems: [
      { type: 'medication', label: 'Diazepam / Fenitoína (Hidantal)', targetId: 'diazepam' },
      { type: 'procedure', label: 'Proteção do Paciente em Crise Convulsiva', targetId: 'crise-convulsiva-procedimento' }
    ],
    recordTemplate: 'Identificado risco de convulsão devido a [histórico de epilepsia / TCE recente / hipertermia]. Adotadas medidas de proteção ao leito: grades elevadas e protegidas. Kit de aspiração montado e testado no leito. [Paciente permaneceu sem crises no período / Apresentou crise convulsiva do tipo tônico-clônica com duração de ___ segundos, sendo lateralizado, protegido e administrado ___ conforme prescrição]. Comunicado equipe médica.',
    sources: ['Protocolo de Manejo de Crises Convulsivas', 'NANDA-I']
  },
  {
    id: 'agitacao',
    title: 'Agitação Psicomotora',
    system: 'Neurológico',
    shortDescription: 'Estado de hiperatividade motora, tensão mental e verbal, podendo resultar em agressividade física e risco de auto e heteroagressão.',
    tags: ['RASS', 'Sedação', 'Contenção Mecânica', 'Segurança'],
    whatToObserve: [
      'Nível de agitação conforme escala (ex: Escala de Richmond - RASS).',
      'Causas orgânicas subjacentes (dor intensa, bexiga cheia/bexigoma, hipóxia, abstinência).',
      'Risco de auto e heteroagressão.',
      'Uso de dispositivos invasivos que possam ser tracionados.'
    ],
    warningSigns: [
      'Agressividade física dirigida contra a própria integridade, equipe ou familiares.',
      'Tentativa de tração de vias aéreas artificiais (IOT), cateter central ou drenos.',
      'Nível de saturação de O₂ caindo de forma aguda (sugere agitação por hipóxia).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de violência direcionada a si mesmo ou a outros',
        description: 'Vulnerabilidade a comportamentos nos quais um indivíduo demonstra que pode ser física, ativa e/ou verbalmente prejudicial a si mesmo ou a outros.',
        definingCharacteristics: [],
        relatedFactors: ['Agitação psicomotora', 'Estado de confusão mental', 'Abstinência'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Descartar causas orgânicas tratáveis: dor, hipóxia (SatO₂), retenção urinária (bexigoma) ou hipoglicemia.',
      'Tentar abordagem verbal calma, manter distância segura e evitar confrontos.',
      'Manter grades do leito elevadas e retirar objetos perigosos ao redor.',
      'Se necessário e estritamente indicado para proteção física, realizar a contenção mecânica temporária sob supervisão do enfermeiro, conforme protocolo institucional e legislação.'
    ],
    monitoring: [
      'Avaliar perfusão, integridade da pele e garroteamento nos membros contidos mecanicamente a cada 1 a 2 horas.',
      'Avaliar nível de sedação/agitação (RASS) periodicamente.'
    ],
    urgentCommunication: [
      'Tração de dispositivo crítico (ex: tubo orotraqueal, cateter de hemodiálise).',
      'Paciente solta-se da contenção mantendo agressividade extrema.',
      'Cianose ou instabilidade hemodinâmica durante a contenção/agitação.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de RASS', targetId: 'rass' },
      { type: 'procedure', label: 'Contenção Mecânica Segura', targetId: 'contencao-mecanica' }
    ],
    recordTemplate: 'Paciente apresenta agitação psicomotora, classificado em RASS ___. Encontra-se [verbalmente agressivo / tentando se levantar do leito / tentando tracionar cateter/sonda]. Descartada hipóxia (SatO₂ ___%) e bexigoma. Realizada abordagem verbal sem sucesso. Executada contenção mecânica em [4 pontos / 2 pontos] para proteção de dispositivos invasivos, sob supervisão e conforme protocolo. Extremidades mantidas aquecidas e com perfusão adequada. Comunicado médico para conduta.',
    sources: ['Resolução COFEN sobre Contenção Mecânica', 'NANDA-I']
  },

  // ==================== GASTROINTESTINAL ====================
  {
    id: 'nauseas-vomitos',
    title: 'Náuseas e Vômitos',
    system: 'Gastrointestinal',
    shortDescription: 'Sensação desagradável de vômito iminente (náusea) e ejeção forçada do conteúdo gástrico pela boca (vômito).',
    tags: ['Desidratação', 'Medicamentos', 'Sonda', 'Dieta'],
    whatToObserve: [
      'Aspecto e quantidade do material vomitado (alimentar, bilioso, fecalóide, hemático).',
      'Frequência e episódios de vômito.',
      'Sinais de desidratação (mucosa seca, turgor cutâneo diminuído).',
      'Associação com dor abdominal, febre ou distensão.'
    ],
    warningSigns: [
      'Vômito hemático (hematêmese) ou com aspecto borráceo (sangramento digestivo).',
      'Vômitos incoercíveis acompanhados de oligúria.',
      'Vômito em paciente sonolento ou com Glasgow rebaixado (alto risco de broncoaspiração).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Náusea',
        description: 'Fenômeno subjetivo de uma sensação desagradável na parte posterior da garganta e no estômago, que pode ou não resultar em vômito.',
        definingCharacteristics: ['Sensação de náusea', 'Aversão a comida', 'Salivação aumentada'],
        relatedFactors: ['Efeitos colaterais de medicamentos (quimioterapia)', 'Distensão gástrica', 'Ansiedade'],
        priority: 'Média'
      },
      {
        name: 'Risco de desequilíbrio eletrolítico',
        description: 'Vulnerabilidade à alteração nos níveis de eletrólitos séricos que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Vômitos repetidos', 'Disfunção renal/gastrintestinal'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Suspender temporariamente a dieta via oral ou enteral.',
      'Manter o paciente em decúbito lateral (ou cabeceira elevada) para evitar aspiração brônquica.',
      'Proporcionar higiene oral imediatamente após o vômito.',
      'Administrar antieméticos conforme prescrição médica.',
      'Se o paciente possuir SNG aberta, certificar-se do funcionamento e drenagem adequada.'
    ],
    monitoring: [
      'Controlar o volume e aspecto dos vômitos.',
      'Monitorar a ingesta e eliminação líquida (Balanço Hídrico).'
    ],
    urgentCommunication: [
      'Hematêmese ou vômito fecalóide.',
      'Instabilidade hemodinâmica (queda de PA e taquicardia) sugestiva de choque hipovolêmico.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Ondansetrona / Metoclopramida', targetId: 'ondansetrona' },
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' }
    ],
    recordTemplate: 'Paciente refere náuseas intensas, evoluindo com ___ episódios de vômitos de aspecto [alimentar / bilioso / hemático], com volume estimado de ___ mL. Realizada suspensão da dieta, posicionado em decúbito lateral, realizada higiene oral e administrado antiemético ___ conforme prescrição médica. Paciente evolui [com melhora do quadro / mantendo vômitos]. Segue em observação.',
    sources: ['NANDA-I 2021-2023', 'Manejo de Sintomas Gastrointestinais na Assistência de Enfermagem']
  },
  {
    id: 'diarreia',
    title: 'Diarreia',
    system: 'Gastrointestinal',
    shortDescription: 'Eliminação frequente de fezes líquidas ou amolecidas, acompanhada ou não de cólicas abdominais.',
    tags: ['Fezes', 'Pele', 'Desidratação', 'Isolamento'],
    whatToObserve: [
      'Consistência, cor, quantidade, presença de sangue, muco ou pus nas fezes.',
      'Frequência das evacuações por turno.',
      'Integridade da pele na região perianal (risco de dermatite associada a incontinência/diarreia).',
      'Sinais de desidratação.'
    ],
    warningSigns: [
      'Diarreia profusa acompanhada de hipotensão ou confusão mental.',
      'Fezes com sangue vivo abundante ou aspecto melênico.',
      'Fezes com odor extremamente fétido associado a febre em paciente sob antibioticoterapia prolongada (sugere infecção por C. difficile).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Diarreia',
        description: 'Eliminação de fezes líquidas ou não formadas.',
        definingCharacteristics: ['Fezes líquidas', 'Dor abdominal', 'Frequência aumentada'],
        relatedFactors: ['Infecção intestinal', 'Uso de antibióticos', 'Alimentação enteral de alta osmolaridade'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Garantir hidratação oral abundante (água, soro caseiro) se tolerada e permitida.',
      'Realizar higiene íntima delicada após cada episódio, secando bem e aplicando barreira protetora (creme contra assaduras).',
      'Trocar fraldas/lençóis imediatamente após a eliminação.',
      'Adotar precauções de contato em caso de suspeita de diarreia infecciosa.'
    ],
    monitoring: [
      'Registrar a consistência e frequência no gráfico de eliminações.',
      'Monitorar sinais vitais e hidratação.'
    ],
    urgentCommunication: [
      'Diarreia com sinais de choque hipovolêmico ou sepse.',
      'Fezes sanguinolentas volumosas.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' },
      { type: 'protocol', label: 'Precauções de Contato / Isolamento', targetId: 'precaucoes-contato' }
    ],
    recordTemplate: 'Paciente apresenta evacuações diarreicas frequentes (___ episódios no turno), de consistência líquida, cor ___, [com / sem] presença de sangue ou muco. Queixa-se de cólicas abdominais. Realizada higiene íntima, aplicada pomada de barreira na região perianal para proteção cutânea. Estimulada hidratação oral. Balanço hídrico e eliminação registrados no prontuário.',
    sources: ['NANDA-I 2021-2023', 'NIC Intervenções de Enfermagem']
  },
  {
    id: 'constipacao',
    title: 'Constipação',
    system: 'Gastrointestinal',
    shortDescription: 'Diminuição na frequência normal de evacuações, acompanhada por eliminação difícil ou incompleta de fezes duras e secas.',
    tags: ['Fezes', 'Fecaloma', 'Abdome', 'Procedimentos'],
    whatToObserve: [
      'Data da última evacuação (número de dias sem evacuar).',
      'Características do abdome (plano, distendido, presença de RHA, dor à palpação).',
      'Esforço evacuatório relatado e desconforto abdominal.',
      'Presença de impactação fecal (fecaloma) ao toque retal, se indicado e sob prescrição/avaliação.'
    ],
    warningSigns: [
      'Abdome distendido, tenso, doloroso, sem eliminação de fezes e flatus (sugere obstrução intestinal/íleo paralítico).',
      'Vômitos fecalóides associados à ausência prolongada de evacuação.',
      'Ausência de ruídos hidroaéreos (RHA) à ausculta abdominal.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Constipação',
        description: 'Diminuição na frequência normal de evacuação, acompanhada por eliminação difícil ou incompleta de fezes e/ou eliminação de fezes excessivamente duras e secas.',
        definingCharacteristics: ['Fezes duras', 'Diminuição da frequência', 'Esforço para evacuar'],
        relatedFactors: ['Imobilidade no leito', 'Baixa ingestão de fibras/líquidos', 'Efeitos colaterais de opióides'],
        priority: 'Baixa'
      }
    ],
    initialConducts: [
      'Estimular a ingestão de líquidos e fibras na dieta (se permitido).',
      'Estimular a deambulação ou mobilização ativa no leito.',
      'Proporcionar privacidade para o paciente usar a comadre ou banheiro.',
      'Administrar laxantes ou realizar enemas conforme prescrição médica.'
    ],
    monitoring: [
      'Controlar e registrar a presença e características de eliminações intestinais diariamente.',
      'Avaliar ruídos hidroaéreos e distensão abdominal diariamente.'
    ],
    urgentCommunication: [
      'Parada total de eliminação de fezes e gases com distensão e dor abdominal progressiva.',
      'Náuseas e vômitos fecalóides secundários a constipação grave.'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Realização de Enema (Lavagem Intestinal)', targetId: 'lavagem-intestinal-enema' },
      { type: 'medication', label: 'Lactulose / Óleo Mineral', targetId: 'lactulose' }
    ],
    recordTemplate: 'Paciente está no ___º dia sem evacuar. Queixa-se de [desconforto abdominal / esforço evacuatório / plenitude gástrica]. Ao exame físico, abdome apresenta-se [plano e flácido / distendido / doloroso à palpação em QSE/QSD], RHA [presentes / diminuídos]. [Administrada medicação laxante / Realizado enema retal conforme prescrição médica]. Evolui [com evacuação de fezes endurecidas em grande quantidade / aguardando resposta terapêutica].',
    sources: ['NANDA-I 2021-2023', 'Semiologia Gastrointestinal em Enfermagem']
  },
  {
    id: 'dor-abdominal',
    title: 'Dor Abdominal',
    system: 'Gastrointestinal',
    shortDescription: 'Dor ou desconforto referido na região abdominal, podendo indicar processos inflamatórios, obstrutivos ou funcionais.',
    tags: ['Abdome', 'Dor', 'Semiologia', 'Sinais Vitais'],
    whatToObserve: [
      'Localização da dor (quadrantes abdominais: epigástrio, fossas ilíacas, etc.).',
      'Características (cólica, queimação, pontada) e irradiação.',
      'Presença de sintomas gastrointestinais associados (náusea, vômito, diarreia, constipação).',
      'Sinais físicos (distensão, rigidez abdominal, ruídos hidroaéreos).',
      'Presença de dor ao descompressão súbita (sinal de Blumberg, indica peritonite).'
    ],
    warningSigns: [
      'Dor abdominal de forte intensidade súbita com "abdome em tábua" (rigidez reflexa/peritonite).',
      'Dor associada a vômitos incoercíveis e ausência de eliminação de fezes/gases.',
      'Instabilidade hemodinâmica concomitante (choque séptico ou hemorrágico).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor aguda',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial.',
        definingCharacteristics: ['Relato de dor', 'Posição de defesa', 'Respostas autonômicas'],
        relatedFactors: ['Agentes lesivos biológicos / físicos'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Manter o paciente em repouso no leito, preferencialmente em posição que reduza a tensão abdominal (ex: Fowler com joelhos fletidos).',
      'Suspender a alimentação por via oral se dor aguda grave até avaliação médica.',
      'Avaliar e registrar os sinais vitais completos.',
      'Evitar aplicar calor local no abdome antes da elucidação diagnóstica (risco de perfuração em apendicite).',
      'Comunicar equipe médica de imediato.'
    ],
    monitoring: [
      'Reavaliar a intensidade e padrão da dor a cada 30 minutos ou conforme evolução.',
      'Controlar episódios de vômitos ou diarreia.'
    ],
    urgentCommunication: [
      'Instalação de rigidez abdominal reflexa generalizada (sinal de abdome agudo).',
      'Associação com hipotensão, sudorese ou taquicardia extrema.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala Visual Analógica (EVA) da Dor', targetId: 'escala-dor' },
      { type: 'exam', label: 'Hemograma / Proteína C Reativa', targetId: 'exames-laboratoriais' }
    ],
    recordTemplate: 'Paciente queixa-se de dor abdominal localizada em [região epigástrica / quadrante inferior direito / difusa], de intensidade ___/10, descrita como [em cólica / queimação], [com / sem] irradiação. Apresenta abdome [flácido / distendido / tenso], com RHA [presentes / ausentes], dor [presente / ausente] à descompressão súbita. Relata episódios associados de [náuseas / vômitos / diarreia / sem outros sintomas]. Mantido em repouso absoluto, dieta suspensa temporariamente e comunicado equipe médica.',
    sources: ['NANDA-I 2021-2023', 'Propedêutica Abdominal na Enfermagem']
  },

  // ==================== RENAL/URINÁRIO ====================
  {
    id: 'oliguria',
    title: 'Oligúria',
    system: 'Renal/Urinário',
    shortDescription: 'Redução do débito urinário para menos de 400 mL/dia em adultos (ou < 0,5 mL/kg/hora), indicando risco de lesão renal aguda ou hipovolemia.',
    tags: ['Débito Urinário', 'Insuficiência Renal', 'Balanço Hídrico', 'Sonda'],
    whatToObserve: [
      'Débito urinário medido hora a hora (em paciente crítico ou com SVD).',
      'Aspecto da urina (concentrada, colúria, presença de sedimentos, hematúria).',
      'Estado de hidratação (turgor cutâneo, umidade de mucosas) e estabilidade de PA.',
      'Sinais de retenção hídrica (edema, crepitações pulmonares).',
      'Exames laboratoriais (ureia e creatinina sérica, potássio).'
    ],
    warningSigns: [
      'Anúria (débito urinário < 50 mL/dia ou zero por horas consecutivas).',
      'Oligúria associada a sinais de insuficiência respiratória (congestão hídrica).',
      'Elevação rápida de potássio (hipercalemia) nos exames laboratoriais.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Eliminação urinária prejudicada',
        description: 'Disfunção na eliminação urinária.',
        definingCharacteristics: ['Oligúria', 'Retenção urinária', 'Disúria'],
        relatedFactors: ['Multicausalidade (hipovolemia, obstrução, lesão renal)'],
        priority: 'Alta'
      },
      {
        name: 'Risco de volume de líquidos desbalanceado',
        description: 'Vulnerabilidade a uma alteração no volume de líquidos intersticial, intracelular ou intravascular.',
        definingCharacteristics: [],
        relatedFactors: ['Comprometimento da função renal'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Confirmar se a sonda vesical de demora (SVD) está pérvia e sem dobras se o paciente a possuir.',
      'Realizar controle rigoroso de balanço hídrico (entradas e saídas).',
      'Verificar o estado volêmico do paciente (sinais de desidratação ou sobrecarga).',
      'Informar a equipe médica sobre o débito urinário inferior ao esperado.'
    ],
    monitoring: [
      'Medir e registrar a diurese a cada 1-2 horas em unidades críticas, ou a cada turno na enfermaria.',
      'Monitorar exames laboratoriais de função renal e eletrólitos.'
    ],
    urgentCommunication: [
      'Ausência total de urina (anúria) por mais de 4-6 horas em paciente com sonda.',
      'Oligúria acompanhada de hipercalemia sintomática ou congestão pulmonar.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' },
      { type: 'exam', label: 'Função Renal (Ureia e Creatinina)', targetId: 'funcao-renal' },
      { type: 'procedure', label: 'Sondagem Vesical de Demora', targetId: 'sondagem-vesical' }
    ],
    recordTemplate: 'Apresenta redução do débito urinário, registrando diurese de ___ mL em ___ horas (média de ___ mL/kg/h). Urina apresenta-se [concentrada e amarelo-escura / colúrica / com sedimentos / hematúrica]. Paciente [em uso de SVD pérvia / com diurese espontânea]. Sinais vitais: PA ___ mmHg, FC ___ bpm. Realizado controle rigoroso de balanço hídrico. Comunicado médico sobre a oligúria.',
    sources: ['Critérios RIFLE / AKIN para Lesão Renal Aguda', 'NANDA-I']
  },
  {
    id: 'retencao-urinaria',
    title: 'Retenção Urinária',
    system: 'Renal/Urinário',
    shortDescription: 'Incapacidade de esvaziar a bexiga completamente, resultando em acúmulo de urina e distensão vesical dolorosa (bexigoma).',
    tags: ['Bexigoma', 'Cateterismo', 'Diurese', 'Procedimentos'],
    whatToObserve: [
      'Presença de tumoração palpável, tensa e dolorosa na região suprapúbica (bexigoma).',
      'Queixa de dor em baixo ventre e incapacidade ou dificuldade para urinar.',
      'Eliminação de urina apenas em pequenas quantidades (gotas ou jato fraco/incontinência por transbordamento).',
      'Tempo desde a última eliminação urinária espontânea.'
    ],
    warningSigns: [
      'Presença de bexigoma visível e extremamente doloroso à palpação leve.',
      'Ausência de diurese por mais de 8-12 horas associada a desconforto abdominal importante.',
      'Sinais de infecção urinária grave associada (febre, calafrios).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Retenção urinária',
        description: 'Esvaziamento incompleto da bexiga.',
        definingCharacteristics: ['Ausência de diurese', 'Distensão vesical', 'Dor suprapúbica'],
        relatedFactors: ['Bloqueio do canal urinário (ex: HPB)', 'Efeitos colaterais de anestésicos/opioides', 'Inibição reflexa'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Tentar estimular a diurese espontânea com medidas físicas (abrir torneira perto do paciente, aplicar compressas mornas em região suprapúbica, banho morno se permitido).',
      'Proporcionar privacidade e posicionamento adequado (sentado ou em pé para homens; sentada para mulheres).',
      'Realizar palpação abdominal cuidadosa para identificar o bexigoma.',
      'Se as medidas falharem, comunicar o enfermeiro/médico para realização de cateterismo vesical de alívio ou demora conforme prescrição e protocolo.'
    ],
    monitoring: [
      'Monitorar o volume drenado no cateterismo de alívio (evitar drenar mais de 1000 mL abruptamente para evitar hematúria ex-vacuo).',
      'Observar se há retorno da diurese espontânea pós-procedimento.'
    ],
    urgentCommunication: [
      'Dor suprapúbica intolerável acompanhada de bexigoma tenso.',
      'Inpossibilidade de passar o cateter vesical de alívio por obstrução uretral (chamar urologista).'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Cateterismo Vesical de Alívio', targetId: 'cateterismo-vesical-alivio' },
      { type: 'procedure', label: 'Cateterismo Vesical de Demora', targetId: 'cateterismo-vesical-demora' }
    ],
    recordTemplate: 'Paciente refere dor em baixo ventre e incapacidade de urinar espontaneamente há ___ horas. Ao exame físico, nota-se distensão em região hipogástrica, com presença de massa palpável, tensa e dolorosa (bexigoma). Realizadas medidas de estímulo físico sem sucesso. Executado [cateterismo vesical de alívio / demora] sob técnica estéril, com drenagem imediata de ___ mL de urina de aspecto [amarelo-claro / concentrado]. Paciente relata alívio imediato da dor.',
    sources: ['NANDA-I 2021-2023', 'Procedimentos Operacionais Padrão - Sondagem Vesical']
  },
  {
    id: 'disuria',
    title: 'Disúria',
    system: 'Renal/Urinário',
    shortDescription: 'Dor, ardência ou desconforto durante a micção, frequentemente indicativa de processo inflamatório ou infeccioso do trato urinário baixo.',
    tags: ['Infecção Urinária', 'ITU', 'Urinálise', 'Sinais'],
    whatToObserve: [
      'Características da dor (ardência no início, durante ou fim da micção).',
      'Sintomas urinários associados (polaciúria: micção frequente em pouca quantidade; urgência miccional; hematúria).',
      'Aspecto da urina (turva, com odor forte, presença de sangue visível).',
      'Presença de febre ou dor lombar (sinais de pielonefrite).'
    ],
    warningSigns: [
      'Disúria acompanhada de febre alta, calafrios e dor lombar importante (punho-percussão positiva / sinal de Giordano) - indica infecção do trato urinário alto/pielonefrite.',
      'Hematúria macroscópica volumosa com coágulos.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Eliminação urinária prejudicada',
        description: 'Disfunção na eliminação urinária.',
        definingCharacteristics: ['Disúria', 'Urgência miccional', 'Frequência miccional'],
        relatedFactors: ['Infecção do trato urinário', 'Inflamação uretral'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Estimular a ingestão hídrica abundante (ajuda a "lavar" as vias urinárias), se não houver restrição.',
      'Orientar o paciente quanto à higiene íntima adequada (limpeza da frente para trás em mulheres).',
      'Coletar amostra de urina (Urina tipo I e Urocultura) conforme solicitação médica e técnicas assépticas.',
      'Orientar a não reter a urina na bexiga.'
    ],
    monitoring: [
      'Observar a evolução do aspecto da urina.',
      'Acompanhar a curva térmica para detectar febre.'
    ],
    urgentCommunication: [
      'Surgimento de febre alta associada a calafrios e dor lombar intensa.',
      'Retenção urinária secundária a dor miccional extrema.'
    ],
    relatedItems: [
      { type: 'exam', label: 'EAS / Urina Tipo I', targetId: 'eas-urina' },
      { type: 'exam', label: 'Urocultura com Antibiograma', targetId: 'urocultura' }
    ],
    recordTemplate: 'Paciente queixa-se de disúria (dor/ardência ao urinar), associada a [polaciúria / urgência miccional / hematúria macroscópica]. Urina apresenta-se com aspecto [turvo / concentrado], com [odor fétido / sem odor]. Giordano [positivo / negativo]. Orientado aumento da ingestão hídrica e realizada coleta de [urina I / urocultura] conforme prescrição. Segue sob observação.',
    sources: ['NANDA-I 2021-2023', 'Protocolo Clínico de Infecção do Trato Urinário']
  },
  {
    id: 'risco-desequilibrio-hidrico',
    title: 'Risco de Desequilíbrio Hídrico',
    system: 'Renal/Urinário',
    shortDescription: 'Vulnerabilidade a alterações nos volumes de líquido intravascular, intersticial ou intracelular, incluindo desidratação e sobrecarga hídrica.',
    tags: ['Balanço Hídrico', 'Desidratação', 'Volume', 'Peso Diário'],
    whatToObserve: [
      'Ganhos e perdas líquidas totais diárias.',
      'Presença de perdas anormais (vômitos, diarreia profusa, drenos, fístulas, poliúria).',
      'Sinais de desidratação (mucosa seca, sede, turgor diminuído) ou sobrecarga (edema, estertores pulmonares, turgência jugular).',
      'Variações rápidas no peso diário (ganho ou perda rápida de peso indica alteração de água corporal).'
    ],
    warningSigns: [
      'Balanço hídrico cumulativo marcadamente positivo associado a dispneia e estertores basais pulmonares.',
      'Perda de peso abrupta > 5% em poucos dias associada a hipotensão postural e turgor cutâneo nulo.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de desequilíbrio no volume de líquidos',
        description: 'Vulnerabilidade a uma alteração nos volumes de líquidos intravascular, intersticial e/ou intracelular.',
        definingCharacteristics: [],
        relatedFactors: ['Perdas extremas por vias fisiológicas ou cirúrgicas', 'Disfunção renal', 'Ingestão insuficiente'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Instalar controle rígido de Balanço Hídrico diário (entradas: soros, dietas, líquidos via oral; saídas: urina, fezes líquidas, vômitos, débitos de drenos).',
      'Pesar o paciente diariamente no mesmo horário, com o mesmo tipo de roupa, se possível.',
      'Garantir infusão precisa de fluidos endovenosos conforme prescrição (usar bomba de infusão se necessário).',
      'Orientar o paciente/acompanhante sobre a importância do registro de ingestão e eliminação.'
    ],
    monitoring: [
      'Fechar o balanço hídrico a cada 12 ou 24 horas e reportar saldos discrepantes.',
      'Avaliar integridade da pele e mucosas diariamente.'
    ],
    urgentCommunication: [
      'Sinais claros de choque hipovolêmico ou congestão pulmonar aguda.',
      'Débito urinário zerado (anúria) por horas associado a balanço positivo elevado.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' },
      { type: 'exam', label: 'Eletrólitos Séricos', targetId: 'eletrolitos' }
    ],
    recordTemplate: 'Identificado risco de desequilíbrio hídrico devido a [perdas gastrointestinais / jejum prolongado / insuficiência renal]. Instalada folha de controle de balanço hídrico de 24 horas. Ao exame: mucosas [coradas e úmidas / ressecadas], turgor cutâneo [preservado / diminuído], [ausência / presença] de edemas. Infundindo soroterapia prescrita em bomba de infusão. Segue sob monitorização rigorosa.',
    sources: ['NANDA-I 2021-2023', 'Diretrizes de Monitorização Hídrica em Pacientes Hospitalizados']
  },

  // ==================== PELE E FERIDAS ====================
  {
    id: 'lesao-por-pressao',
    title: 'Lesão por Pressão (LPP)',
    system: 'Pele e Feridas',
    shortDescription: 'Dano localizado na pele e/ou tecidos moles subjacentes, geralmente sobre uma proeminência óssea, resultante de pressão prolongada ou fricção.',
    tags: ['Curativo', 'Braden', 'Prevenção', 'Estágio', 'LPP'],
    whatToObserve: [
      'Localização (sacro, calcâneo, trocânteres, occipital são os mais comuns).',
      'Estágio da lesão (Estágio 1 a 4, não classificável ou LPP tissular profunda).',
      'Dimensões da lesão (comprimento, largura, profundidade).',
      'Aspecto do leito da lesão (tecido de granulação, esfacelo, necrose) e bordas.',
      'Tipo e quantidade de exsudato (seroso, purulento, serossanguinolento) e presença de odor.',
      'Pele perilesional (maceração, eritema, integridade).'
    ],
    warningSigns: [
      'Presença de necrose úmida, esfacelo abundante e odor fétido com sinais inflamatórios na pele ao redor (sugere infecção local/celulite).',
      'Exposição óssea ou tendinosa visível (LPP Estágio 4 - alto risco de osteomielite).',
      'Flutuação tecidual sugerindo abscesso subjacente.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Integridade da pele prejudicada',
        description: 'Epiderme e/ou derme alteradas.',
        definingCharacteristics: ['Rompimento da integridade da pele', 'Invasão de estruturas corporais'],
        relatedFactors: ['Fatores mecânicos (pressão, cisalhamento)', 'Umidade excessiva', 'Nutrição inadequada'],
        priority: 'Média'
      },
      {
        name: 'Integridade tissular prejudicada',
        description: 'Dano à membrana mucosa, córnea, sistema tegumentar, fáscia muscular, músculo, tendão, osso, cartilagem, cápsula articular e/ou ligamento.',
        definingCharacteristics: ['Dano tecidual', 'Destruição de tecido'],
        relatedFactors: ['Pressão sobre proeminência óssea'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Limpar a lesão com jato de soro fisiológico morno sob técnica asséptica.',
      'Aplicar cobertura adequada conforme estágio da lesão e prescrição do enfermeiro/protocolo de feridas (ex: AGE, hidrocoloide, hidrogel, alginato).',
      'Realizar a mudança de decúbito rigorosa de 2 em 2 horas.',
      'Garantir alívio total da pressão sobre a área lesionada (uso de coxins, colchão pneumático).',
      'Manter a pele limpa e hidratada, livre de umidade excessiva por incontinência.'
    ],
    monitoring: [
      'Avaliar o aspecto da lesão a cada troca de curativo e realizar evolução de ferida completa a cada 7 dias (ou conforme protocolo).',
      'Acompanhar a cicatrização e relatar piora.'
    ],
    urgentCommunication: [
      'Surgimento de sinais de infecção sistêmica (febre, leucocitose, sepse com foco cutâneo).',
      'Presença de crepitação gasosa na pele ao redor ou necrose de liquefação rápida.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de Braden', targetId: 'braden' },
      { type: 'procedure', label: 'Realização de Curativo de LPP', targetId: 'curativo-ferida' },
      { type: 'protocol', label: 'Protocolo de Prevenção de LPP', targetId: 'prevencao-lpp' }
    ],
    recordTemplate: 'Paciente apresenta Lesão por Pressão localizada em [região sacral / calcâneo ___], classificada em [Estágio 1 / 2 / 3 / 4 / não classificável]. Apresenta leito com ___% de tecido de [granulação / esfacelo / necrose], bordas [íntegras / maceradas], exsudato [ausente / seroso / purulento] em [pequena / moderada / grande] quantidade, [sem / com] odor fétido. Realizada limpeza com SF 0,9% morno em jato, aplicada cobertura com ___ e fechamento do curativo conforme protocolo. Realizada mudança de decúbito e posicionamento no leito.',
    sources: ['National Pressure Injury Advisory Panel (NPIAP)', 'NANDA-I', 'Diretrizes de Tratamento de Feridas - Cofen']
  },
  {
    id: 'risco-lesao-pressao',
    title: 'Risco de Lesão por Pressão',
    system: 'Pele e Feridas',
    shortDescription: 'Vulnerabilidade ao desenvolvimento de lesões na pele e tecidos subjacentes decorrente de pressão prolongada.',
    tags: ['Prevenção', 'Braden', 'Mudança de Decúbito', 'Segurança'],
    whatToObserve: [
      'Mobilidade física no leito (acamado, cadeirante).',
      'Sensibilidade sensorial (capacidade de reagir a desconforto físico).',
      'Exposição da pele à umidade (incontinência fecal ou urinária, sudorese).',
      'Estado nutricional e ingesta alimentar.',
      'Fricção e cisalhamento durante mobilizações.'
    ],
    warningSigns: [
      'Escala de Braden com escore indicando alto risco (pontuação ≤ 12).',
      'Eritema que não desaparece após alívio da pressão (LPP Estágio 1 iminente).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de lesão por pressão',
        description: 'Vulnerabilidade ao desenvolvimento de lesões de pele e/ou tecido mole subjacente.',
        definingCharacteristics: [],
        relatedFactors: ['Imobilidade física', 'Umidade excessiva', 'Desnutrição', 'Sensibilidade diminuída'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Estabelecer cronograma de mudança de decúbito de 2 em 2 horas.',
      'Utilizar colchão de alívio de pressão (ex: pneumático ou piramidal).',
      'Aplicar película protetora ou protetor de barreira na pele exposta a fluidos corporais.',
      'Utilizar coxins de espuma/gel para proteger calcâneos, joelhos e maléolos.',
      'Evitar elevar a cabeceira do leito acima de 30° de forma prolongada para reduzir cisalhamento.'
    ],
    monitoring: [
      'Avaliar a pontuação da Escala de Braden periodicamente (ex: a cada 48h ou na admissão).',
      'Inspecionar visualmente toda a pele, com foco nas proeminências ósseas, a cada banho ou mudança de decúbito.'
    ],
    urgentCommunication: [
      'Identificação de eritema que não empalidece sob pressão em calcanhar ou região sacra (início de LPP).'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de Braden', targetId: 'braden' },
      { type: 'protocol', label: 'Protocolo de Prevenção de Lesões de Pele', targetId: 'prevencao-lpp' }
    ],
    recordTemplate: 'Avaliado risco de LPP pela Escala de Braden, com pontuação total de ___ (Risco [Alto / Moderado / Leve]). Paciente encontra-se acamado, dependente de mobilização. Pele apresenta-se [íntegra / hidratada / ressecada], com presença de eritema [empalidecente / não empalidecente] em região ___. Instalada escala de mudança de decúbito 2/2h, colchão pneumático ativo no leito, aplicados protetores de calcâneos e hidratação da pele.',
    sources: ['Diretriz Nacional de Prevenção de LPP - Anvisa', 'NANDA-I']
  },
  {
    id: 'ferida-operatoria',
    title: 'Ferida Operatória',
    system: 'Pele e Feridas',
    shortDescription: 'Incisão cirúrgica intencional realizada para fins terapêuticos, necessitando monitoramento do processo de cicatrização e prevenção de infecções.',
    tags: ['Cirurgia', 'Curativo', 'Deiscência', 'Infecção Cirúrgica'],
    whatToObserve: [
      'Aspecto da linha de sutura (aproximação das bordas, presença de pontos íntegros).',
      'Presença de sinais inflamatórios (dor local, calor, rubor, edema).',
      'Drenagem de exsudato (seroso, hemático, purulento) e quantidade.',
      'Presença e funcionamento de drenos (tipo, débito e aspecto do líquido drenado).',
      'Deiscência de sutura (separação das bordas).'
    ],
    warningSigns: [
      'Drenagem de exsudato purulento abundante com odor fétido.',
      'Abertura espontânea dos pontos de sutura (deiscência).',
      'Vermelhidão importante que se estende muito além da linha de incisão com febre (sinal de celulite/abscesso cirúrgico).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de infecção de sítio cirúrgico',
        description: 'Vulnerabilidade à invasão de organismos patogênicos no local da incisão cirúrgica.',
        definingCharacteristics: [],
        relatedFactors: ['Procedimento cirúrgico recente', 'Presença de dreno', 'Diabetes descompensado'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Realizar curativo de ferida operatória utilizando técnica estéril (primeiras 24-48h geralmente curativo oclusivo seco).',
      'Manter a ferida limpa e seca.',
      'Esvaziar e mensurar o débito dos drenos cirúrgicos sob técnica asséptica, mantendo o vácuo se aplicável (ex: Portovac).',
      'Orientar o paciente a evitar esforços físicos que tracionem a sutura.'
    ],
    monitoring: [
      'Inspecionar o curativo a cada turno para detectar sangramentos ou saturação de exsudato.',
      'Registrar diariamente o débito e aspecto do dreno.'
    ],
    urgentCommunication: [
      'Deiscência súbita de sutura com evisceração (exposição de alças intestinais).',
      'Sangramento ativo abundante na ferida operatória (hemorragia).',
      'Sinais flogísticos exuberantes com febre.'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Curativo Estéril / Cirúrgico', targetId: 'curativo-esteril' },
      { type: 'protocol', label: 'Prevenção de Infecção de Sítio Cirúrgico', targetId: 'infeccao-sitio-cirurgico' }
    ],
    recordTemplate: 'Incisão cirúrgica em [região abdominal / MSE / ___], com bordas [aproximadas / deiscência parcial de ___ cm], com pontos [íntegros / rompidos]. Curativo apresentava-se [limpo e seco / saturado com exsudato serossanguinolento]. [Presença / Ausência] de dreno tipo ___ com débito de ___ mL de líquido ___ no período. Realizada limpeza com SF 0,9%, secagem e oclusão com gaze estéril/adesivo conforme protocolo. Paciente refere dor leve local.',
    sources: ['Diretriz da OMS para Prevenção de Infecção de Sítio Cirúrgico', 'NANDA-I']
  },
  {
    id: 'integridade-pele-prejudicada',
    title: 'Integridade da Pele Prejudicada',
    system: 'Pele e Feridas',
    shortDescription: 'Alteração na epiderme e/ou derme, podendo se manifestar como escoriações, dermatites, assaduras, xerose ou fissuras.',
    tags: ['Pele', 'Dermatite', 'Xerose', 'Lesão', 'Prevenção'],
    whatToObserve: [
      'Presença de xerose cutânea (pele extremamente seca) e descamação.',
      'Dermatites associadas à umidade ou incontinência (região perineal).',
      'Presença de fissuras (especialmente em calcâneos de diabéticos).',
      'Lesões por fricção (skin tears) em pele frágil de idosos.'
    ],
    warningSigns: [
      'Pele perianal com eritema intenso, perda de epiderme e sangramento local (dermatite grave).',
      'Fissuras profundas em pés de diabéticos com sinais flogísticos (alto risco de úlcera infecciosa).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Integridade da pele prejudicada',
        description: 'Epiderme e/ou derme alteradas.',
        definingCharacteristics: ['Rompimento da superfície da pele', 'Invasão de estruturas corporais'],
        relatedFactors: ['Fatores mecânicos', 'Umidade', 'Extremos de temperatura', 'Estado nutricional desequilibrado'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Higienizar a pele com sabonete de pH neutro e secar sem esfregar.',
      'Aplicar hidratantes corporais ricos em AGE (Ácidos Graxos Essenciais) ou ureia (evitar passar entre os dedos dos pés).',
      'Utilizar cremes de barreira à base de óxido de zinco ou silicone na região perineal em pacientes com incontinência.',
      'Manter roupas de cama esticadas e sem dobras.'
    ],
    monitoring: [
      'Inspecionar áreas de atrito e dobras cutâneas diariamente (verificar intertrigo).',
      'Avaliar a hidratação da pele a cada banho.'
    ],
    urgentCommunication: [
      'Ruptura cutânea extensa ou suspeita de fasciíte necrotizante em membros inferiores (pele brilhante, dor intensa desproporcional e bolhas).'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Cuidados com a Pele e Banho', targetId: 'banho-leito-cuidados' },
      { type: 'protocol', label: 'Manejo de Dermatite Associada a Incontinência', targetId: 'dermatite-incontinencia' }
    ],
    recordTemplate: 'Pele apresenta-se [ressecada / com descamação / dermatite em região perineal / lesão por fricção em MSE]. [Presença / Ausência] de prurido local. Realizada higiene íntima, seca a pele sem atrito, aplicado creme de barreira em região perineal. Hidratado o corpo com loção à base de AGE. Roupas de cama mantidas limpas, secas e esticadas no leito.',
    sources: ['NANDA-I 2021-2023', 'Consenso Nacional de Dermatite Associada à Incontinência (DAI)']
  },

  // ==================== METABÓLICO ====================
  {
    id: 'hiperglicemia',
    title: 'Hiperglicemia',
    system: 'Metabólico',
    shortDescription: 'Elevação da glicose sanguínea (glicemia capilar > 180 mg/dL), necessitando monitorar sinais de cetoacidose ou estado hiperosmolar.',
    tags: ['Glicose', 'Diabetes', 'Insulina', 'Sinais Vitais', 'Cetoacidose'],
    whatToObserve: [
      'Nível de glicemia capilar (HGT).',
      'Presença de sintomas clássicos (poliúria, polidipsia: sede excessiva, boca seca).',
      'Hálito cetônico (sabor de maçã podre) e padrão respiratório (respiração rápida e profunda de Kussmaul).',
      'Nível de consciência e presença de náuseas/vômitos.'
    ],
    warningSigns: [
      'Glicemia capilar > 300 mg/dL ou marcada como "HIGH" no aparelho.',
      'Presença de hálito cetônico e respiração de Kussmaul (sinais de Cetoacidose Diabética - CAD).',
      'Confusão mental, torpor ou náuseas/vômitos associados à hiperglicemia.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de glicose instável',
        description: 'Vulnerabilidade à variação dos níveis de glicose/açúcar no sangue em relação aos limites saudáveis, que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Adesão insuficiente ao regime terapêutico', 'Infecção', 'Disfunção pancreática'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Verificar a glicemia capilar imediatamente.',
      'Verificar os sinais vitais, com foco em FC e padrão respiratório.',
      'Administrar insulina rápida ou ultrarrápida conforme escala de correção prescrita pelo médico.',
      'Estimular a ingestão de água (se o paciente estiver consciente e sem náuseas) para ajudar na eliminação urinária do excesso de glicose.',
      'Comunicar a equipe médica se a glicemia persistir elevada após correção.'
    ],
    monitoring: [
      'Reavaliar a glicemia capilar 1 a 2 horas após a administração de insulina de correção.',
      'Controlar rigorosamente a diurese.'
    ],
    urgentCommunication: [
      'Hiperglicemia associada a sintomas de cetoacidose (vômitos, hálito cetônico, sonolência).',
      'Glicemia persistente > 250 mg/dL com rebaixamento de consciência.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Insulina Regular / Humalog', targetId: 'insulina-rapida' },
      { type: 'exam', label: 'Glicemia Capilar', targetId: 'glicemia-capilar' },
      { type: 'protocol', label: 'Protocolo de CAD (Cetoacidose Diabética)', targetId: 'cetoacidose-diabetica' }
    ],
    recordTemplate: 'Identificada hiperglicemia com glicemia capilar de ___ mg/dL. Paciente refere [polidipsia e boca seca / sem sintomas relatados]. Padrão ventilatório [eupneico / hiperpneico], hálito [característico / cetônico]. Administradas ___ UI de insulina [regular / rápida] via subcutânea em região [abdominal / deltoide] conforme esquema de correção prescrito. Comunicado médico e orientada ingesta hídrica.',
    sources: ['Diretrizes da Sociedade Brasileira de Diabetes (SBD)', 'NANDA-I']
  },
  {
    id: 'hipoglicemia',
    title: 'Hipoglicemia',
    system: 'Metabólico',
    shortDescription: 'Queda da glicose sanguínea (geralmente glicemia capilar < 70 mg/dL), configurando uma emergência clínica metabólica devido ao risco de dano neurológico.',
    tags: ['Glicose Baixa', 'Insulina', 'Sudorese', 'Urgência'],
    whatToObserve: [
      'Glicemia capilar imediatamente.',
      'Presença de sintomas autonômicos (sudorese fria, tremores, taquicardia, palidez, fome).',
      'Sintomas neuroglicopênicos (tontura, confusão mental, fala arrastada, sonolência, convulsão).',
      'Última dose de insulina ou antidiabético oral administrada e horário das refeições.'
    ],
    warningSigns: [
      'Glicemia capilar < 50 mg/dL.',
      'Confusão mental, perda de consciência ou convulsão.',
      'Sudorese fria intensa e incapacidade de deglutição (risco de broncoaspiração se tentar ofertar alimento por VO).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de glicose instável',
        description: 'Vulnerabilidade à variação dos níveis de glicose/açúcar no sangue em relação aos limites saudáveis, que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Administração de dose excessiva de insulina', 'Atraso na ingestão alimentar', 'Exercício físico vigoroso'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Se o paciente estiver **CONSCIENTE** e apto a deglutir: ofertar 15g de carboidratos rápidos por via oral (ex: 1 colher de sopa de açúcar dissolvida em água, ou 150ml de suco de laranja/refrigerante comum). Reavaliar glicemia em 15 minutos (Regra dos 15).',
      'Se o paciente estiver **INCONSCIENTE** ou incapaz de deglutir: **NÃO** dar nada por via oral. Puncionar acesso venoso (se não houver) e administrar glicose a 50% (geralmente 4 ampolas de 20ml = 40g de glicose) por via endovenosa direta, conforme prescrição ou protocolo de emergência.',
      'Comunicar equipe médica de imediato.'
    ],
    monitoring: [
      'Verificar glicemia capilar a cada 15 minutos até que esteja estável e > 80 mg/dL.',
      'Monitorar o nível de consciência.'
    ],
    urgentCommunication: [
      'Hipoglicemia grave refratária com perda persistente de consciência.',
      'Ocorrência de convulsão durante a crise hipoglicêmica.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Glicose 50%', targetId: 'glicose-50' },
      { type: 'exam', label: 'Glicemia Capilar', targetId: 'glicemia' },
      { type: 'protocol', label: 'Protocolo de Hipoglicemia Hospitalar', targetId: 'hipoglicemia-conduta' }
    ],
    recordTemplate: 'Identificada hipoglicemia grave com glicemia capilar de ___ mg/dL. Paciente apresenta-se [inconsciente / confuso / sudoreico e trêmulo, consciente]. Diante da [incapacidade / capacidade] de deglutição, realizada conduta de urgência: [infundidas ___ ampolas de glicose 50% EV em acesso venoso periférico / ofertados 15g de carboidrato rápido via oral] conforme protocolo. Nova glicemia capilar após 15 minutos revelou ___ mg/dL. Comunicado equipe médica.',
    sources: ['Diretrizes da SBD - Manejo da Hipoglicemia', 'NANDA-I']
  },
  {
    id: 'hipertermia-febre',
    title: 'Hipertermia / Febre',
    system: 'Metabólico',
    shortDescription: 'Elevação da temperatura corporal acima dos limites normais (Febre: T ≥ 37,8°C; Hipertermia: falha nos mecanismos termorreguladores).',
    tags: ['Febre', 'Sinais Vitais', 'Infecção', 'Antitérmicos'],
    whatToObserve: [
      'Temperatura axilar exata.',
      'Presença de calafrios, sudorese, pele quente e ruborizada.',
      'Sinais vitais associados (taquicardia e taquipneia são comuns na febre).',
      'Presença de dor (cefaleia, mialgia) ou irritabilidade.',
      'Focos potenciais de infecção (feridas, cateteres, tosse, disúria).'
    ],
    warningSigns: [
      'Temperatura corporal ≥ 39,5°C.',
      'Febre alta associada a confusão mental, torpor ou rigidez de nuca (Giordano/Brudzinski positivo).',
      'Febre em paciente cardiopata grave (eleva muito o consumo de O₂ do miocárdio).',
      'Abalos musculares ou convulsão (especialmente em crianças).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Hipertermia',
        description: 'Temperatura corporal central acima da variação diária normal devido a falha na termorregulação.',
        definingCharacteristics: ['Temperatura corporal acima dos limites', 'Pele quente', 'Taquicardia'],
        relatedFactors: ['Desidratação', 'Atividade vigorosa', 'Exposição ao calor'],
        priority: 'Média'
      },
      {
        name: 'Termorregulação ineficaz',
        description: 'Flutuação de temperatura entre a hipotermia e a hipertermia.',
        definingCharacteristics: ['Flutuações de temperatura', 'Calafrios', 'Pele fria/quente'],
        relatedFactors: ['Infecção', 'Oscilações ambientais'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Administrar antipiréticos (antitérmicos) conforme prescrição médica (ex: Dipirona, Paracetamol).',
      'Promover medidas de resfriamento físico: retirar excesso de roupas, manter ambiente fresco e ventilado.',
      'Realizar compressas mornas (evitar água fria ou álcool, pois causam vasoconstrição e tremores, elevando a temperatura central).',
      'Estimular a ingestão de líquidos para repor perdas pela sudorese.'
    ],
    monitoring: [
      'Reavaliar a temperatura axilar 1 hora após a administração do antitérmico.',
      'Monitorar a frequência cardíaca e a frequência respiratória.'
    ],
    urgentCommunication: [
      'Febre persistente que não cede após antitérmicos e medidas físicas em paciente crítico.',
      'Crise convulsiva febril em paciente pediátrico.',
      'Instabilidade hemodinâmica (sinais de choque séptico).'
    ],
    relatedItems: [
      { type: 'medication', label: 'Dipirona / Paracetamol', targetId: 'dipirona' },
      { type: 'exam', label: 'Hemocultura / Urocultura', targetId: 'culturas' }
    ],
    recordTemplate: 'Paciente apresenta pico febril com temperatura axilar medida em ___°C. Apresenta-se [corado e sudoreico / com calafrios e pele fria]. Aferidos sinais vitais: FC ___ bpm, FR ___ irpm. Administrado antitérmico ___ conforme prescrição médica. Retirado excesso de vestimentas e aplicadas medidas de resfriamento físico. Temperatura reavaliada após 1h, registrando ___°C. Comunicado equipe de enfermagem.',
    sources: ['NANDA-I 2021-2023', 'Protocolo de Controle de Febre e Termorregulação']
  },
  {
    id: 'desidratacao',
    title: 'Desidratação',
    system: 'Metabólico',
    shortDescription: 'Perda excessiva de água e eletrólitos pelo organismo, manifestando-se por boca seca, sede e diminuição do turgor da pele.',
    tags: ['Volume', 'Sede', 'Turgor', 'Balanço Hídrico'],
    whatToObserve: [
      'Mucosa oral e ocular (grau de umidade).',
      'Turgor da pele (sinal da prega cutânea).',
      'Nível de sede relatado pelo paciente.',
      'Débito urinário (urina concentrada e em menor quantidade).',
      'Sinais vitais (foco em hipotensão postural e taquicardia).'
    ],
    warningSigns: [
      'Hipotensão arterial importante associada a taquicardia.',
      'Ausência de lágrimas e mucosas completamente secas.',
      'Sonolência, apatia ou torpor.',
      'Oligúria severa ou anúria.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Volume de líquidos deficiente',
        description: 'Redução dos líquidos intravascular, intersticial e/ou intracelular. Refere-se a desidratação, perda de líquidos isolada, sem alteração no sódio.',
        definingCharacteristics: ['Mucosas secas', 'Turgor cutâneo diminuído', 'Urina concentrada', 'Sede'],
        relatedFactors: ['Perda ativa de líquidos (diarreia, vômito)', 'Ingestão insuficiente de líquidos'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Estimular a hidratação oral fracionada com água, soro de reidratação oral (SRO) ou água de coco se tolerado.',
      'Suspender temporariamente jejuns desnecessários, sob coordenação clínica.',
      'Garantir acesso venoso para hidratação parenteral prescrita.',
      'Evitar exposição do paciente a calor excessivo.'
    ],
    monitoring: [
      'Realizar balanço hídrico rigoroso.',
      'Verificar a densidade e aspecto da urina.',
      'Avaliar melhora clínica (umidade de mucosas, turgor cutâneo).'
    ],
    urgentCommunication: [
      'Sinais de choque hipovolêmico (hipotensão grave, TEC > 3s, pele fria).',
      'Incapacidade total de ingesta oral por vômitos persistentes.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Balanço Hídrico', targetId: 'balanco-hidrico' },
      { type: 'protocol', label: 'Protocolo de Reidratação Oral e Venosa', targetId: 'reidratacao-protocolo' }
    ],
    recordTemplate: 'Paciente apresenta sinais de desidratação, com queixa de sede, mucosas [ressecadas / desidratadas], turgor cutâneo [diminuído / lento], olhos [fundos / normais]. Apresenta diurese concentrada e em menor volume. Iniciada [hidratação oral fracionada / infusão de soro ___ a ___ ml/h conforme prescrição médica]. Sinais vitais: PA ___ mmHg, FC ___ bpm. Segue sob monitorização e balanço hídrico.',
    sources: ['NANDA-I 2021-2023', 'Diretrizes de Reidratação da OMS']
  },

  // ==================== DOR ====================
  {
    id: 'dor-aguda',
    title: 'Dor Aguda',
    system: 'Dor',
    shortDescription: 'Experiência sensorial e emocional desagradável de início súbito ou lento, de intensidade leve a severa, com término previsto.',
    tags: ['Dor', 'Escala de Dor', 'Analgesia', 'Sinais Vitais'],
    whatToObserve: [
      'Localização da dor e irradiação.',
      'Intensidade medida por escala apropriada (EVA, escala de faces, etc.).',
      'Qualidade da dor (aperto, queimação, pontada, cólica).',
      'Respostas fisiológicas autonômicas (elevação de PA, FC, FR, sudorese).',
      'Fatores que aliviam ou pioram a dor.'
    ],
    warningSigns: [
      'Dor insuportável (nota 9 ou 10) refratária a analgésicos fortes (como opioides).',
      'Dor torácica anginosa súbita.',
      'Dor abdominal súbita de forte intensidade com sinais de peritonite.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor aguda',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial; início súbito ou lento, intensidade leve a severa com término previsto.',
        definingCharacteristics: ['Relato verbal de dor', 'Posicionamento de defesa', 'Expressão facial de dor', 'Parâmetros autonômicos alterados'],
        relatedFactors: ['Agentes lesivos biológicos, químicos, físicos ou mecânicos'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Acolher a queixa de dor e realizar a mensuração na escala apropriada.',
      'Administrar analgésicos conforme prescrição médica e horário.',
      'Auxiliar o paciente a adotar uma posição confortável no leito que alivie a dor.',
      'Aplicar medidas não farmacológicas (compressas mornas ou frias se indicadas, ambiente silencioso, técnicas de relaxamento).',
      'Comunicar equipe de saúde se a dor persistir sem alívio.'
    ],
    monitoring: [
      'Reavaliar a intensidade da dor 30 a 60 minutos após a administração de analgésicos orais ou 15 a 30 minutos após analgésicos endovenosos.',
      'Monitorar efeitos colaterais de analgésicos fortes (ex: depressão respiratória ou sonolência com opioides).'
    ],
    urgentCommunication: [
      'Dor aguda intensa refratária à terapia analgésica máxima.',
      'Sinais de rebaixamento respiratório ou hipotensão grave após analgesia com opioides (ex: Morfina).'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala Visual Analógica da Dor', targetId: 'escala-dor' },
      { type: 'medication', label: 'Morfina / Tramadol / Dipirona', targetId: 'analgesicos' }
    ],
    recordTemplate: 'Paciente queixa-se de dor localizada em [região abdominal / membro inferior ___ / lombar], descrita como [em cólica / pontada / aperto], com intensidade aferida em ___/10 na escala de dor. Apresenta comportamento [tranquilo / álgico / posição de defesa]. Aferidos sinais vitais: PA ___ mmHg, FC ___ bpm. Administrado analgésico ___ conforme prescrição. Após ___ minutos, paciente relata [alívio completo / redução da dor para nota ___ / ausência de melhora].',
    sources: ['NANDA-I 2021-2023', 'Diretriz de Controle da Dor Aguda da OMS']
  },
  {
    id: 'dor-cronica',
    title: 'Dor Crônica',
    system: 'Dor',
    shortDescription: 'Sensação desagradável de duração superior a 3 meses, associada a patologias crônicas ou lesões consolidadas.',
    tags: ['Dor', 'Crônica', 'Qualidade de Vida', 'Escala de Dor'],
    whatToObserve: [
      'Impacto da dor nas atividades de vida diária (sono, locomoção, apetite).',
      'Histórico de tratamento de dor e medicações em uso em domicílio.',
      'Padrões de dor ao longo do dia.',
      'Nível de ansiedade ou depressão associada à dor.'
    ],
    warningSigns: [
      'Piora súbita da intensidade da dor habitual associada a novos sintomas neurológicos.',
      'Sinais de toxicidade ou abuso de analgésicos (ex: constipação severa por opioides).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor crônica',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial com duração superior a 3 meses.',
        definingCharacteristics: ['Relato de dor', 'Mudança na atividade', 'Fadiga', 'Depressão'],
        relatedFactors: ['Condição musculoesquelética crônica', 'Infiltração tumoral', 'Lesão nervosa crônica'],
        priority: 'Baixa'
      }
    ],
    initialConducts: [
      'Realizar avaliação detalhada da dor utilizando escala de dor apropriada.',
      'Garantir a administração de analgésicos de uso contínuo rigorosamente no horário para manter níveis plasmáticos estáveis.',
      'Orientar e aplicar medidas não farmacológicas de alívio (mudança de posição, calor local se indicado, distração cognitiva).',
      'Promover ambiente propício ao repouso e sono de qualidade.'
    ],
    monitoring: [
      'Avaliar a eficácia das medicações de uso contínuo ao longo do turno.',
      'Monitorar a presença de efeitos adversos comuns como constipação, náusea e prurido.'
    ],
    urgentCommunication: [
      'Dor crônica agudizada intolerável refratária às medicações de resgate prescritas.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala Visual Analógica da Dor', targetId: 'escala-dor' },
      { type: 'medication', label: 'Laxantes para Pacientes em Uso de Opioides', targetId: 'laxantes' }
    ],
    recordTemplate: 'Paciente com histórico de dor crônica em [coluna lombar / articulações MMII], refere dor de intensidade ___/10 no momento. Relata que a dor [prejudica o sono / dificulta deambulação]. Mantida rotina analgésica com ___ conforme prescrito. Orientado técnicas de relaxamento e aplicada compressa morna local. Paciente refere [melhora parcial / sem alterações no quadro].',
    sources: ['NANDA-I 2021-2023', 'Diretrizes de Manejo da Dor Crônica']
  },
  {
    id: 'dor-pos-operatoria',
    title: 'Dor Pós-Operatória',
    system: 'Dor',
    shortDescription: 'Dor aguda decorrente do trauma cirúrgico recente, necessitando manejo agressivo para permitir recuperação e evitar complicações.',
    tags: ['Cirurgia', 'Recuperação', 'Analgesia', 'Escala de Dor'],
    whatToObserve: [
      'Intensidade da dor referida na escala visual.',
      'Relação da dor com a mobilização, tosse ou fisioterapia motora.',
      'Aspecto do curativo cirúrgico concomitante (sinais de sangramento).',
      'Sinais vitais (taquicardia, hipertensão).'
    ],
    warningSigns: [
      'Dor pós-operatória insuportável que não melhora após opioides endovenosos (sugere complicação cirúrgica, como isquemia, infecção ou deiscência interna).',
      'Dor severa associada a hipotensão ou sangramento ativo.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor aguda',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial.',
        definingCharacteristics: ['Relato de dor', 'Posição de defesa', 'Expressão facial'],
        relatedFactors: ['Trauma cirúrgico mecânico / invasivo'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Mensurar a dor na escala visual analógica.',
      'Administrar a analgesia prescrita (geralmente protocolo de dor pós-operatória com dipirona + anti-inflamatório e resgate de opioide).',
      'Orientar o paciente a apoiar a incisão cirúrgica com as mãos ou travesseiro ao tossir ou se mover para reduzir a tração nos pontos.',
      'Posicionar confortavelmente no leito.'
    ],
    monitoring: [
      'Reavaliar a dor após 30 minutos da analgesia.',
      'Monitorar a sonolência ou náuseas pós-opioides.'
    ],
    urgentCommunication: [
      'Dor abdominal súbita intensa pós-cirurgia abdominal com rigidez de parede.',
      'Queda do padrão respiratório (FR < 10 irpm) induzida por opioides.'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de Dor', targetId: 'escala-dor' },
      { type: 'procedure', label: 'Curativo Cirúrgico', targetId: 'curativo-operatório' }
    ],
    recordTemplate: 'Paciente no ___º dia de pós-operatório de [colecistectomia / ___], refere dor de intensidade ___/10 em região da incisão cirúrgica. Sinais vitais: PA ___ mmHg, FC ___ bpm. Administrada analgesia prescrita ___ [EV / VO] e orientado técnica de proteção da ferida ao tossir/mobilizar. Pós-analgesia, paciente refere [melhora da dor para nota ___ / alívio da dor], conseguindo se mover no leito.',
    sources: ['NANDA-I 2021-2023', 'Protocolo de Dor Pós-Operatória da Sociedade de Anestesiologia']
  },

  // ==================== RENAL/URINÁRIO ====================
  // (Obs: Os itens de Renal/Urinário foram inseridos acima sob o bloco do respectivo sistema)

  // ==================== METABÓLICO ====================
  // (Obs: Os itens de Metabólico foram inseridos acima sob o bloco do respectivo sistema)

  // ==================== DOR ====================
  // (Obs: Os itens de Dor foram inseridos acima sob o bloco do respectivo sistema)

  // ==================== SEGURANÇA ====================
  {
    id: 'risco-queda',
    title: 'Risco de Queda',
    system: 'Segurança do paciente',
    shortDescription: 'Vulnerabilidade aumentada à queda acidental que pode resultar em lesão física.',
    tags: ['Prevenção de Quedas', 'Morse', 'Segurança', 'Idoso'],
    whatToObserve: [
      'Histórico de quedas nos últimos 3 meses.',
      'Limitação de mobilidade física ou marcha instável.',
      'Uso de dispositivos de auxílio (bengala, andador) ou marcha sem apoio.',
      'Estado mental e nível de orientação.',
      'Uso de medicações sedativas, diuréticos ou hipotensores.',
      'Presença de dispositivos invasivos que limitem movimentos.'
    ],
    warningSigns: [
      'Escala de Morse indicando alto risco de quedas (pontuação ≥ 45).',
      'Paciente confuso ou desorientado que insiste em levantar-se do leito sozinho.',
      'Hipotensão postural importante relatada ao se levantar.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de quedas',
        description: 'Suscetibilidade aumentada a quedas que podem causar dano físico.',
        definingCharacteristics: [],
        relatedFactors: ['Histórico de quedas', 'Idade ≥ 65 anos', 'Marcha comprometida', 'Uso de medicamentos diuréticos/sedativos'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Manter as grades do leito elevadas a todo momento.',
      'Manter a campainha de chamada e objetos de uso pessoal ao alcance fácil do paciente.',
      'Orientar o paciente e o acompanhante sobre o risco de quedas e a necessidade de solicitar auxílio para levantar-se.',
      'Manter o leito em posição baixa e travado.',
      'Identificar o leito e o paciente com pulseira ou placa de risco de queda conforme protocolo institucional.'
    ],
    monitoring: [
      'Avaliar o risco de quedas na admissão e diariamente pela Escala de Morse.',
      'Inspecionar o leito e o ambiente quanto a fios soltos, piso escorregadio ou iluminação inadequada.'
    ],
    urgentCommunication: [
      'Ocorrência de queda do leito ou de altura (deve ser comunicada imediatamente para avaliação de TCE/fraturas e notificação do evento adverso).'
    ],
    relatedItems: [
      { type: 'scale', label: 'Escala de Risco de Quedas (Morse)', targetId: 'morse' },
      { type: 'protocol', label: 'Protocolo Nacional de Prevenção de Quedas', targetId: 'prevencao-quedas' }
    ],
    recordTemplate: 'Avaliado risco de quedas pela Escala de Morse com pontuação total de ___ (Risco [Alto / Moderado / Baixo]). Adotadas medidas de prevenção: grades do leito mantidas elevadas e travadas, leito mantido em posição baixa, campainha de chamada ao alcance do paciente. Orientado paciente e acompanhante quanto aos riscos e necessidade de auxílio para deambulação. Colocada pulseira de identificação de risco.',
    sources: ['Protocolo Nacional de Prevenção de Quedas - Ministério da Saúde', 'NANDA-I']
  },
  {
    id: 'risco-infeccao',
    title: 'Risco de Infecção',
    system: 'Segurança do paciente',
    shortDescription: 'Vulnerabilidade à invasão e multiplicação de organismos patogênicos que podem comprometer a saúde.',
    tags: ['Lavagem de Mãos', 'Acesso Venoso', 'SVD', 'Segurança'],
    whatToObserve: [
      'Presença e integridade de dispositivos invasivos (acesso venoso periférico/central, SVD, dreno).',
      'Aspecto dos sítios de inserção de cateteres (presença de calor, rubor, dor ou secreção).',
      'Integridade da pele e presença de feridas.',
      'Valores laboratoriais (hemograma com leucocitose).'
    ],
    warningSigns: [
      'Sinais flogísticos nítidos no sítio de inserção de acesso venoso central (dor, rubor, pus).',
      'Urina turva e fétida em paciente com SVD associada a febre.',
      'Abertura de sutura cirúrgica com saída de secreção purulenta.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de infecção',
        description: 'Vulnerabilidade à invasão e multiplicação de organismos patogênicos que podem comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Defesa primária inadequada (rompimento da pele)', 'Procedimentos invasivos', 'Doença crônica'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Realizar higienização rigorosa das mãos antes e após qualquer contato com o paciente.',
      'Utilizar técnica asséptica para manipulação de acessos, curativos e sondas.',
      'Manter o sistema de drenagem da SVD fechado e a bolsa coletora abaixo do nível da bexiga.',
      'Realizar antissepsia adequada da pele antes de punções ou procedimentos.'
    ],
    monitoring: [
      'Avaliar diariamente a necessidade de manutenção de dispositivos invasivos (retirar assim que possível).',
      'Verificar sinais vitais, com foco na temperatura axilar.'
    ],
    urgentCommunication: [
      'Instalação de febre alta associada a calafrios em paciente com acesso venoso central.',
      'Sinais de choque séptico (febre/hipotermia, hipotensão, taquicardia).'
    ],
    relatedItems: [
      { type: 'exam', label: 'Hemoculturas', targetId: 'hemoculturas' },
      { type: 'procedure', label: 'Punção de Acesso Venoso Periférico', targetId: 'puncao-avp' },
      { type: 'protocol', label: 'Protocolo de Higiene das Mãos', targetId: 'higiene-maos' }
    ],
    recordTemplate: 'Identificado risco de infecção devido a [presença de AVP em MSE / CVC em subclávia D / SVD / ferida operatória]. Dispositivos inspecionados: [AVP pérvio, sem sinais flogísticos / CVC com curativo limpo e íntegro / inserção sem secreção]. Realizada higiene das mãos e manipulação dos dispositivos sob técnica asséptica. Paciente mantém-se afebril.',
    sources: ['Diretrizes da ANVISA para Prevenção de Infecções Relacionadas à Assistência', 'NANDA-I']
  },
  {
    id: 'risco-sangramento',
    title: 'Risco de Sangramento',
    system: 'Segurança do paciente',
    shortDescription: 'Vulnerabilidade à redução no volume de sangue que pode comprometer a saúde, decorrente de anticoagulantes, plaquetopenia ou lesões ativas.',
    tags: ['Coagulação', 'Plaquetas', 'Anticoagulante', 'Segurança'],
    whatToObserve: [
      'Presença de sangramentos ativos (epistaxe, gengivorragia, hematúria, sangramento no curativo).',
      'Presença de petéquias, equimoses ou hematomas na pele.',
      'Sinais de sangramento oculto (melena: fezes escuras e fétidas; hematêmese).',
      'Uso de anticoagulantes (Enoxaparina, Heparina, Varfarina) e antiplaquetários.',
      'Resultados laboratoriais de coagulação (TAP, TTPA, contagem de plaquetas).'
    ],
    warningSigns: [
      'Plaquetopenia severa (< 50.000/mm³).',
      'Sangramento ativo volumoso por qualquer via (epistaxe incontrolável, hemorragia cirúrgica).',
      'Sinais de choque hemorrágico (hipotensão súbita, taquicardia, palidez).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de sangramento',
        description: 'Vulnerabilidade à redução no volume de sangue que pode comprometer a saúde.',
        definingCharacteristics: [],
        relatedFactors: ['Regime terapêutico (anticoagulação)', 'Plaquetopenia', 'Histórico de sangramento gastrointestinal'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Evitar injeções intramusculares em pacientes anticoagulados ou plaquetopênicos.',
      'Utilizar escova de dentes de cerdas macias para higiene oral e evitar lâminas de barbear comuns.',
      'Realizar compressão prolongada (mínimo 5-10 minutos) nos sítios de punção venosa pós-coleta de sangue.',
      'Orientar o paciente a evitar atividades com risco de trauma físico.'
    ],
    monitoring: [
      'Monitorar a contagem de plaquetas e exames de coagulação nos prontuários.',
      'Avaliar a presença de sangue na urina ou fezes.'
    ],
    urgentCommunication: [
      'Instalação de sangramento ativo volumoso e incontrolável.',
      'Rebaixamento de consciência associado a risco de sangramento intracraniano (principalmente em pós-trauma).'
    ],
    relatedItems: [
      { type: 'exam', label: 'Coagulograma / Plaquetas', targetId: 'coagulograma' },
      { type: 'medication', label: 'Enoxaparina (Clexane) / Heparina', targetId: 'anticoagulantes' }
    ],
    recordTemplate: 'Identificado risco de sangramento devido a [plaquetopenia severa de ___ / uso de anticoagulante oral / pós-operatório recente]. [Ausência / Presença] de sangramentos ativos (gengivorragia, epistaxe). Pele [sem lesões purpúricas / com presença de petéquias em ___]. Orientado paciente quanto aos cuidados de prevenção (escovação suave, evitar traumas). Exames de coagulograma sob monitorização.',
    sources: ['NANDA-I 2021-2023', 'Diretrizes de Segurança do Paciente na Terapia Anticoagulante']
  },
  {
    id: 'risco-broncoaspiracao',
    title: 'Risco de Broncoaspiração',
    system: 'Segurança do paciente',
    shortDescription: 'Vulnerabilidade à penetração de líquidos ou sólidos nas vias aéreas inferiores, comum em idosos, disfágicos ou sedados.',
    tags: ['Prevenção', 'Sonda', 'Aspiração', 'Segurança'],
    whatToObserve: [
      'Presença de reflexo de tosse e náusea.',
      'Capacidade de deglutição e controle de saliva.',
      'Nível de sedação e escala de Glasgow.',
      'Dieta enteral correndo em infusão contínua ou intermitente.'
    ],
    warningSigns: [
      'Tosse contínua, engasgo ou cianose labial durante oferta de líquidos.',
      'Resíduo gástrico elevado (> 200ml) em paciente com sonda enteral.',
      'Ausência de reflexo de deglutição em paciente sonolento.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de aspiração',
        description: 'Suscetibilidade à entrada de secreções gastrointestinais, secreções orofaríngeas, sólidos ou líquidos nas vias traqueobrônquicas.',
        definingCharacteristics: [],
        relatedFactors: ['Deglutição comprometida', 'Nível de consciência diminuído', 'Presença de sonda para alimentação'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Manter cabeceira elevada a 45° durante toda a alimentação.',
      'Verificar o posicionamento correto da sonda enteral antes de cada administração de dieta ou medicamentos.',
      'Suspender a infusão da dieta se o paciente apresentar náuseas, vômitos ou distensão abdominal.',
      'Se o paciente estiver sonolento, posicionar em decúbito lateral em caso de vômitos.'
    ],
    monitoring: [
      'Checar o posicionamento da sonda e resíduo gástrico a cada 4-6h na infusão contínua.',
      'Monitorar a saturação de O₂ e a frequência respiratória pós-refeições.'
    ],
    urgentCommunication: [
      'Episódio evidente de aspiração de vômito ou dieta enteral.',
      'Queda aguda de saturação de O₂ acompanhada de tosse espasmódica e desconforto respiratório.'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Cuidados com Sonda Enteral', targetId: 'sonda-enteral-procedimento' },
      { type: 'scale', label: 'Escala de Glasgow', targetId: 'glasgow' }
    ],
    recordTemplate: 'Paciente com risco de broncoaspiração devido a [disfagia neurológica / SNE para alimentação]. Mantido com cabeceira elevada a 45°. [Dieta enteral suspensa devido a náuseas / Dieta enteral infundida sob parâmetros adequados]. Sonda testada com pH/ausculta e posicionamento confirmado. Sem sinais de desconforto respiratório ou engasgos.',
    sources: ['NANDA-I 2021-2023', 'Protocolo Multiprofissional de Prevenção de Broncoaspiração']
  },

  // ==================== MATERNO-INFANTIL ====================
  {
    id: 'risco-gestacional',
    title: 'Risco Gestacional',
    system: 'Materno-infantil',
    shortDescription: 'Vulnerabilidade à ocorrência de complicações maternas ou fetais decorrentes de condições prévias ou induzidas pela gravidez (ex: DHEG, pré-eclâmpsia).',
    tags: ['Gestante', 'Pressão Alta', 'Pré-eclâmpsia', 'Fetal', 'Urgência'],
    whatToObserve: [
      'Pressão arterial (valores ≥ 140/90 mmHg exigem atenção).',
      'Presença de cefaleia persistente, distúrbios visuais (escotomas: luzes brilhantes) e epigastralgia (Tríade de iminência de eclampsia).',
      'presença de edema súbito em mãos e face.',
      'Batimentos Cardiofetais (BCF) e dinâmica uterina.',
      'Movimentação fetal relatada pela gestante.'
    ],
    warningSigns: [
      'PA ≥ 160/110 mmHg (emergência hipertensiva na gestação).',
      'Crise convulsiva em gestante (eclâmpsia).',
      'Queixa de dor de cabeça intensa com luzes brilhantes na visão e dor de estômago.',
      'BCF < 110 bpm ou > 160 bpm (sofrimento fetal).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Risco de binômio mãe-feto perturbado',
        description: 'Vulnerabilidade à interrupção da relação simbiótica mãe-feto como resultado de co-morbidades ou condições relacionadas à gestação.',
        definingCharacteristics: [],
        relatedFactors: ['Hipertensão induzida pela gravidez', 'Complicações pré-natais', 'Cuidado pré-natal inadequado'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Colocar a gestante em repouso no leito, preferencialmente em decúbito lateral esquerdo (melhora o fluxo uteroplacentário).',
      'Aferir imediatamente a PA e verificar BCF (foco em identificar sofrimento fetal).',
      'Puncionar acesso venoso periférico calibroso.',
      'Evitar estímulos luminosos ou sonoros intensos no quarto (prevenção de convulsão).',
      'Chamar o médico de plantão imediatamente.'
    ],
    monitoring: [
      'Acompanhar a PA e BCF de forma rigorosa.',
      'Monitorar a presença de proteinúria através de exames rápidos (tira teste), se indicado.'
    ],
    urgentCommunication: [
      'Instalação de convulsões na gestante.',
      'Perda de líquido amniótico meconial ou sangramento vaginal volumoso.',
      'Alteração grave de BCF.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Sulfato de Magnésio', targetId: 'sulfato-magnesio' },
      { type: 'calculator', label: 'Cálculo de IG e DPP', targetId: 'ig-dpp' },
      { type: 'protocol', label: 'Protocolo de Pré-Eclâmpsia / Eclâmpsia', targetId: 'pre-eclampsia' }
    ],
    recordTemplate: 'Gestante admitida com queixa de [cefaleia / epigastralgia / escotomas cintilantes / assintomática]. Sinais vitais: PA de ___ mmHg, FC ___ bpm, temperatura ___°C. BCF auditável em ___ bpm, ritmo regular. Colocada em decúbito lateral esquerdo no leito, com iluminação reduzida no ambiente. Acesso venoso puncionado. Comunicado médico imediatamente para avaliação de pré-eclâmpsia.',
    sources: ['Diretriz de Hipertensão na Gestação - FEBRASGO', 'NANDA-I']
  },
  {
    id: 'dor-gestante',
    title: 'Dor em Gestante',
    system: 'Materno-infantil',
    shortDescription: 'Avaliação da dor na gestação, diferenciando dores fisiológicas osteomusculares de contrações uterinas de parto ou quadros agudos.',
    tags: ['Gestante', 'Dinâmica Uterina', 'Dor', 'Parto'],
    whatToObserve: [
      'Localização da dor (lombar, baixo ventre, epigástrio).',
      'Presença de dinâmica uterina (contrações palpáveis: frequência e duração em 10 minutos).',
      'Associação com perda de líquido ou sangue por via vaginal.',
      'Sinais vitais maternos e BCF.'
    ],
    warningSigns: [
      'Dor abdominal súbita intensa com abdome rígido e dor à palpação (sugere Descolamento Prematuro de Placenta - DPP).',
      'Dor lombar ou em baixo ventre em gestante de pré-termo (< 37 semanas) com contrações regulares (risco de trabalho de parto prematuro).',
      'Sangramento vaginal de cor vermelho vivo associado à dor.'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Dor aguda',
        description: 'Sensação sensorial e emocional desagradável associada a lesão tecidual real ou potencial.',
        definingCharacteristics: ['Relato de dor', 'Posição de defesa', 'Respostas autonômicas'],
        relatedFactors: ['Contrações uterinas', 'Processo patológico gravídico'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Posicionar a gestante confortavelmente em decúbito lateral esquerdo.',
      'Avaliar a dinâmica uterina posicionando a mão espalmada sobre o fundo uterino por 10 minutos (marcar quantas contrações ocorrem e a duração de cada uma).',
      'Verificar o BCF imediatamente.',
      'Inspecionar se há perdas vaginais ativas (líquido ou sangue).',
      'Comunicar equipe de obstetrícia.'
    ],
    monitoring: [
      'Acompanhar a frequência e ritmo das contrações a cada hora ou conforme evolução.',
      'Monitorar BCF pós-contrações.'
    ],
    urgentCommunication: [
      'Dor aguda intensa súbita com rigidez uterina persistente (sinal de DPP).',
      'Sofrimento fetal agudo detected via BCF.'
    ],
    relatedItems: [
      { type: 'calculator', label: 'Cálculo de Dinâmica Uterina', targetId: 'dinamica-uterina' },
      { type: 'protocol', label: 'Protocolo de Admissão em Trabalho de Parto', targetId: 'trabalho-parto' }
    ],
    recordTemplate: 'Gestante refere dor [tipo cólica em baixo ventre / lombar], de intensidade ___/10. Realizada avaliação de dinâmica uterina: [presença de ___ contrações em 10 minutos, durando ___ segundos cada / ausência de contrações uterinas]. BCF aferido em ___ bpm, estável. [Presença / Ausência] de perdas vaginais líquidas ou sanguinolentas. Posicionada em decúbito lateral esquerdo. Comunicado obstetra de plantão.',
    sources: ['NANDA-I 2021-2023', 'Manual de Obstetrícia do Ministério da Saúde']
  },
  {
    id: 'aleitamento-dificuldade',
    title: 'Aleitamento Materno com Dificuldade',
    system: 'Materno-infantil',
    shortDescription: 'Dificuldades no processo de amamentação relacionadas à pega incorreta, ingurgitamento mamário, fissuras mamilares ou dor.',
    tags: ['Amamentação', 'Puerpério', 'Pega', 'Cuidados de Enfermagem'],
    whatToObserve: [
      'Técnica de amamentação (posicionamento da mãe e do RN, abocanhamento da aréola, sucção efetiva).',
      'Aspecto das mamas (flácidas, cheias, ingurgitadas/empedradas).',
      'Presença de lesões nos mamilos (fissuras, escoriações, sangramentos).',
      'Comportamento do recém-nascido (satisfeito após a mamada, irritado, choroso).'
    ],
    warningSigns: [
      'Mama com sinais inflamatórios exuberantes (calor, rubor local, dor intensa) associados a febre materna (sinais de mastite).',
      'RN apresentando sinais de desidratação (hipoatividade, boca seca, fralda seca por muitas horas).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Amamentação prejudicada',
        description: 'Dificuldade em fornecer leite ao lactente ou criança diretamente da mama, o que pode comprometer o estado nutricional do bebê/criança.',
        definingCharacteristics: ['Pega inadequada', 'Dor ao amamentar', 'Lesão mamilar', 'Esvaziamento incompleto'],
        relatedFactors: ['Conhecimento insuficiente sobre a técnica', 'Anatomia mamilar desfavorável', 'Dor materna'],
        priority: 'Média'
      }
    ],
    initialConducts: [
      'Orientar e demonstrar a técnica correta de amamentação (criança de frente para a mãe, barriga com barriga; boca bem aberta abocanhando grande parte da aréola, lábios virados para fora).',
      'Orientar a ordenha manual da aréola antes de oferecer a mama se estiver ingurgitada (para amaciar a aréola e facilitar a pega).',
      'Orientar a aplicação do próprio leite materno nos mamilos lesionados pós-mamadas (propriedades cicatrizantes/hidratantes) e banho de sol moderado nas mamas.',
      'Apoiar e incentivar psicologicamente a puérpera, reduzindo a ansiedade.'
    ],
    monitoring: [
      'Acompanhar a mamada em tempo real para corrigir posicionamento.',
      'Inspecionar as mamas diariamente durante a internação.'
    ],
    urgentCommunication: [
      'Suspeita de mastite infecciosa com febre e abscesso mamário iminente.',
      'Perda de peso excessiva do recém-nascido (> 10% do peso de nascimento).'
    ],
    relatedItems: [
      { type: 'procedure', label: 'Técnica de Amamentação e Pega Correta', targetId: 'pega-amamentacao' },
      { type: 'protocol', label: 'Manejo do Ingurgitamento Mamário', targetId: 'ingurgitamento-mamario' }
    ],
    recordTemplate: 'Puérpera apresenta dificuldades no aleitamento materno, queixando-se de [dor nas mamadas / mamilos doloridos / empedramento]. Ao exame das mamas: [mamilos íntegros / presença de fissuras em mama D/E], mamas [flácidas / ingurgitadas]. Observada a mamada: [pega incorreta com abocanhamento exclusivo do mamilo / posicionamento inadequado]. Realizada orientação de pega correta, massagem e ordenha manual de alívio na aréola. RN realizou sucção por ___ minutos, apresentando-se calmo pós-mamada.',
    sources: ['NANDA-I 2021-2023', 'Caderno de Atenção Básica - Amamentação e Alimentação Infantil']
  },
  {
    id: 'febre-crianca',
    title: 'Febre em Criança',
    system: 'Materno-infantil',
    shortDescription: 'Elevação da temperatura em paciente pediátrico, necessitando avaliação de sinais de gravidade, hidratação e prevenção de convulsão febril.',
    tags: ['Pediatria', 'Febre', 'Antitérmico', 'Segurança'],
    whatToObserve: [
      'Temperatura axilar precisa.',
      'Nível de atividade e reatividade da criança (ativa ao brincar vs. apática/gemendo).',
      'Sinais de desidratação (olhos fundos, ausência de lágrimas, saliva espessa, moleira deprimida em lactentes).',
      'Padrão respiratório (aumento de FR é comum, mas esforço respiratório sugere gravidade).',
      'Presença de manchas vermelhas na pele (petéquias/rash).'
    ],
    warningSigns: [
      'Febre em lactente jovem com menos de 3 meses (exige avaliação médica imediata e exames).',
      'Criança extremamente apática, hipoativa, que não fixa o olhar ou apresenta choro inconsolável.',
      'Presença de rigidez de nuca ou petéquias na pele.',
      'Abalos musculares ou perda de consciência (convulsão febril).'
    ],
    possibleNursingDiagnoses: [
      {
        name: 'Hipertermia',
        description: 'Temperatura corporal central acima da variação diária normal devido a falha na termorregulação.',
        definingCharacteristics: ['Elevação da temperatura', 'Taquicardia', 'Pele quente', 'Calafrios'],
        relatedFactors: ['Infecção viral/bacteriana', 'Desidratação'],
        priority: 'Alta'
      }
    ],
    initialConducts: [
      'Administrar o antitérmico prescrito rigorosamente conforme o peso da criança (ex: Dipirona, Paracetamol ou Ibuprofeno).',
      'Desagasalhar a criança, mantendo roupas leves, e manter o ambiente fresco.',
      'Estimular a ingestão fracionada de líquidos (água, leite materno, sucos).',
      'Se necessário, banho morno (temperatura da água próxima à corporal) para conforto (evitar água fria/gelada que causa tremores).'
    ],
    monitoring: [
      'Aferir a temperatura axilar a cada 1-2 horas até a estabilização.',
      'Monitorar o estado geral de reatividade e aceitação hídrica.'
    ],
    urgentCommunication: [
      'Febre alta em lactente < 3 meses.',
      'Ocorrência de convulsão febril.',
      'Criança apática ou sonolenta que não responde a estímulos verbais/dolorosos.'
    ],
    relatedItems: [
      { type: 'medication', label: 'Dipirona Pediátrica / Ibuprofeno', targetId: 'analgesicos-pediatricos' },
      { type: 'calculator', label: 'Cálculo de Dose Pediátrica por Peso', targetId: 'dose-pediatrica' }
    ],
    recordTemplate: 'Criança apresenta pico febril com temperatura axilar de ___°C, acompanhada de [mãe / pai]. Encontra-se [ativa e comunicativa / apática / irritada e chorosa]. [Presença / Ausência] de manchas na pele ou rigidez de nuca. Administrado antitérmico ___ conforme prescrição pediátrica em dose calculada por peso. Oferecidos líquidos via oral com boa aceitação. Temperatura após 1h de ___°C. Segue sob observação.',
    sources: ['NANDA-I 2021-2023', 'Tratado de Pediatria SBP - Manejo da Febre']
  }
];
