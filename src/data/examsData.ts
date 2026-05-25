export interface ExamCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  examCount: number;
}

export interface ExamItem {
  id: string;
  name: string;
  abbreviation: string;
  category: 'hematologia' | 'bioquimica' | 'imunologia' | 'gasometria' | 'urinalise' | 'hormonios';
  shortDescription: string;
  referenceRange: string;
  listReferenceRange?: string; // Concise reference range for list screen
  unit: string;
  whatIs: string;
  highMeaning: string;
  lowMeaning: string;
  highThreshold?: string;
  lowThreshold?: string;
  criticalValues?: string;
  criticalValuesExplanation?: string;
  nursingCare: string[];
  collectionCare: string;
  relatedCalculators?: { id: string; name: string }[];
  sources: string;
}

export const examCategories: ExamCategory[] = [
  {
    id: 'hematologia',
    name: 'Hematologia',
    icon: 'water-outline',
    color: '#F87171',
    description: 'Hemograma, plaquetas, coagulação e mais.',
    examCount: 18
  },
  {
    id: 'bioquimica',
    name: 'Bioquímica',
    icon: 'flask-outline',
    color: '#34D399',
    description: 'Função renal, hepática, eletrólitos e mais.',
    examCount: 22
  },
  {
    id: 'imunologia',
    name: 'Imunologia',
    icon: 'shield-outline',
    color: '#A78BFA',
    description: 'PCR, VHS, sorologias, procalcitonina e mais.',
    examCount: 12
  },
  {
    id: 'gasometria',
    name: 'Gasometria',
    icon: 'cellular-outline',
    color: '#60A5FA',
    description: 'Gasometria arterial e venosa.',
    examCount: 4
  },
  {
    id: 'urinalise',
    name: 'Urinálise',
    icon: 'color-fill-outline',
    color: '#FBBF24',
    description: 'EAS, sedimento, proteinúria e mais.',
    examCount: 6
  },
  {
    id: 'hormonios',
    name: 'Hormônios',
    icon: 'git-branch-outline',
    color: '#EC4899',
    description: 'Tireoide, cortisol, insulina e mais.',
    examCount: 10
  }
];

export const examsData: ExamItem[] = [
  {
    id: 'hemograma-completo',
    name: 'Hemograma Completo',
    abbreviation: 'Hemograma',
    category: 'hematologia',
    shortDescription: 'Avaliação geral das células do sangue (hemácias, leucócitos e plaquetas).',
    referenceRange: 'Ver componentes individuais',
    listReferenceRange: 'Ver comp.',
    unit: '-',
    whatIs: 'O hemograma é um exame de triagem abrangente que avalia quantitativa e qualitativamente as três principais linhagens celulares do sangue periférico: a série vermelha (eritrograma), a série branca (leucograma) e as plaquetas.',
    highMeaning: 'Eritrocitose (desidratação, DPOC, policitemia vera), Leucocitose (infecção, inflamação, leucemia) ou Trombocitose (processos reacionais, esplenectomia).',
    lowMeaning: 'Anemia (perda sanguínea, carências nutricionais), Leucopenia (infecções virais, quimioterapia, aplasia medular) ou Trombocitopenia (destruição imune, consumo, infiltração medular).',
    nursingCare: [
      'Orientar o paciente sobre a coleta rápida.',
      'Verificar histórico de transfusão de sangue recente.',
      'Acompanhar a integridade da pele no local da punção.',
      'Avaliar presença de sinais flogísticos se houver acessos.'
    ],
    collectionCare: 'Tubo de tampa roxa (EDTA). Homogeneizar por inversão suave de 8 a 10 vezes imediatamente após a coleta para evitar microcoágulos. Não exige jejum obrigatório.',
    sources: 'Protocolo de Coletas HCFMUSP / Sociedade Brasileira de Patologia Clínica'
  },
  {
    id: 'hemoglobina',
    name: 'Hemoglobina',
    abbreviation: 'Hb',
    category: 'hematologia',
    shortDescription: 'Proteína das hemácias responsável pelo transporte de oxigênio.',
    referenceRange: '12,0 – 16,0 (Mulheres) | 13,5 – 17,5 (Homens)',
    listReferenceRange: '12,0 – 17,5',
    unit: 'g/dL',
    whatIs: 'A hemoglobina é a proteína metaloproteica contendo ferro presente nos eritrócitos. Sua principal função fisiológica é o transporte de oxigênio dos pulmões para os tecidos periféricos e de dióxido de carbono dos tecidos de volta para os pulmões.',
    highMeaning: 'Poliglobulia. Encontrada em casos de desidratação severa, hipóxia crônica (tabagismo, DPOC, grandes altitudes) e policitemia vera.',
    lowMeaning: 'Anemia. Pode indicar sangramentos agudos ou crônicos, deficiências nutricionais (ferro, B12, folato), hemodiluição e insuficiência renal crônica.',
    criticalValues: '< 7,0 g/dL ou > 20,0 g/dL',
    criticalValuesExplanation: 'Risco de hipóxia tecidual grave (se < 7) ou hiperviscosidade sanguínea com risco tromboembólico (se > 20).',
    nursingCare: [
      'Monitorar sinais de hipóxia (taquicardia, dispneia, palidez cutânea).',
      'Em valores críticos (< 7,0 g/dL), comunicar equipe médica para possível necessidade transfusional.',
      'Garantir repouso no leito para evitar episódios de síncope por fadiga.',
      'Realizar coleta sem garroteamento prolongado para evitar hemoconcentração.'
    ],
    collectionCare: 'Tubo de tampa roxa (EDTA). Evitar garroteamento prolongado para não induzir hemoconcentração artificial da amostra.',
    sources: 'Diretrizes da Associação Brasileira de Hematologia e Hemoterapia (ABHH)'
  },
  {
    id: 'hematocrito',
    name: 'Hematócrito',
    abbreviation: 'Ht',
    category: 'hematologia',
    shortDescription: 'Porcentagem de volume ocupado pelas hemácias no sangue.',
    referenceRange: '37 – 48% (Mulheres) | 40 – 54% (Homens)',
    listReferenceRange: '37 – 54%',
    unit: '%',
    whatIs: 'O hematócrito quantifica a proporção volumétrica ocupada pelas hemácias em relação ao volume total de sangue. É uma medida indireta da concentração de glóbulos vermelhos.',
    highMeaning: 'Indica hemoconcentração por desidratação (perdas hídricas, queimaduras), policitemia ou hipóxia tecidual crônica.',
    lowMeaning: 'Indica anemia, perda hemática aguda, hiper-hidratação/hemodiluição ou redução da produção medular.',
    nursingCare: [
      'Avaliar turgor cutâneo e sinais de desidratação se o Ht estiver elevado.',
      'Acompanhar balanço hídrico rigoroso em pacientes cardiopatas ou renais.',
      'Orientar repouso se houver anemia clínica associada.',
      'Evitar garroteamento prolongado na coleta.'
    ],
    collectionCare: 'Tubo de tampa roxa (EDTA). Processar a amostra rapidamente para evitar alterações volumétricas das hemácias.',
    sources: 'Sociedade Brasileira de Hematologia e Hemoterapia'
  },
  {
    id: 'leucocitos',
    name: 'Leucócitos Totais',
    abbreviation: 'WBC',
    category: 'hematologia',
    shortDescription: 'Células de defesa do sistema imunológico.',
    referenceRange: '4.000 – 11.000',
    unit: '/mm³',
    whatIs: 'Os leucócitos constituem a série branca do sangue. São responsáveis pela resposta imunológica celular e humoral, atuando na defesa do organismo contra patógenos invasores, corpos estranhos e células neoplásicas.',
    highMeaning: 'Leucocitose. Associada a infecções bacterianas ou virais agudas, inflamação sistêmica, estresse físico grave, queimaduras e distúrbios mieloproliferativos (leucemia).',
    lowMeaning: 'Leucopenia. Associada a infecções virais severas (ex: dengue), aplasia medular, quimioterapia, doenças autoimunes ou hiperesplenismo.',
    criticalValues: '< 2.000 ou > 30.000 /mm³',
    criticalValuesExplanation: 'Risco extremo de infecções oportunistas por neutropenia grave (se < 2.000) ou suspeita de leucemização/reação leucemoide extrema.',
    nursingCare: [
      'Em leucopenia grave (< 2.000/mm³), instituir precauções para paciente neutropênico (isolamento protetor, restrição de visitas, higiene oral rigorosa).',
      'Monitorar rigorosamente a curva térmica (sinais de febre/sepse).',
      'Promover técnicas assépticas rigorosas em todos os procedimentos invasivos.',
      'Observar sinais de infecção localizada (secreções, calor local, rubor).'
    ],
    collectionCare: 'Tubo de tampa roxa (EDTA). Enviar ao laboratório sem refrigeração excessiva para evitar lise celular.',
    sources: 'Consenso da Sociedade Brasileira de Infectologia'
  },
  {
    id: 'plaquetas',
    name: 'Plaquetas',
    abbreviation: 'PLT',
    category: 'hematologia',
    shortDescription: 'Fragmentos celulares essenciais para a coagulação sanguínea.',
    referenceRange: '150.000 – 450.000',
    unit: '/mm³',
    whatIs: 'As plaquetas ou trombócitos são fragmentos citoplasmáticos anucleados derivados de megacariócitos na medula óssea. Desempenham papel crucial na hemostasia primária, formando o tampão plaquetário no local da lesão endotelial.',
    highMeaning: 'Trombocitose. Encontrada em síndromes mieloproliferativas, esplenectomizados, processos inflamatórios crônicos e anemia ferropriva.',
    lowMeaning: 'Trombocitopenia. Causada por destruição autoimune (Púrpura), sequestro esplênico (hiperesplenismo), dengue, quimioterapia, sepse ou consumo (CIVD).',
    criticalValues: '< 50.000 ou > 1.000.000 /mm³',
    criticalValuesExplanation: 'Risco aumentado de sangramento espontâneo em traumas (se < 50.000) ou risco hemorrágico crítico (< 10.000 a 20.000). Risco de fenômenos trombóticos se > 1.000.000.',
    nursingCare: [
      'Em trombocitopenia grave (< 50.000/mm³), instituir protocolo de prevenção de sangramentos (evitar injeções IM, usar escova de dentes macia, evitar traumas).',
      'Monitorar presença de petéquias, equimoses, epistaxe ou sangramento gengival.',
      'Garantir repouso absoluto em leito se < 20.000/mm³ para evitar hemorragias intracranianas espontâneas.',
      'Nunca coletar a amostra em membros com infusão de heparina.'
    ],
    collectionCare: 'Tubo de tampa roxa (EDTA). Garantir homogeneização imediata para evitar formação de agregados plaquetários que causam pseudotrombocitopenia.',
    sources: 'Protocolo de Prevenção de Sangramentos HCFMUSP'
  },
  {
    id: 'creatinina',
    name: 'Creatinina',
    abbreviation: 'Cr',
    category: 'bioquimica',
    shortDescription: 'Marcador principal da função renal e filtração glomerular.',
    referenceRange: '0,6 – 1,2',
    unit: 'mg/dL',
    whatIs: 'A creatinina é um subproduto metabólico da degradação da creatina fosfato no tecido muscular, eliminada de forma constante e quase exclusiva por filtração glomerular. Sua concentração sérica correlaciona-se inversamente com a Taxa de Filtração Glomerular (TFG).',
    highMeaning: 'Lesão Renal Aguda (LRA) ou Doença Renal Crônica (DRC). Também elevada em desidratação extrema, obstruções do trato urinário e rabdomiólise.',
    lowMeaning: 'Pouco frequente. Encontrada em indivíduos com desnutrição severa, atrofia muscular grave, baixa massa magra e gravidez (por hiperfiltração).',
    criticalValues: '> 3,5 mg/dL (ou aumento > 3x o valor basal)',
    criticalValuesExplanation: 'Deterioração renal aguda grave com risco de uremia, hipercalemia severa e necessidade de terapia substitutiva renal dialítica.',
    nursingCare: [
      'Monitorar rigorosamente o débito urinário (diurese horária se paciente grave).',
      'Ajustar dose de medicamentos nefrotóxicos ou de excreção renal de acordo com a prescrição.',
      'Evitar o uso de contrastes iodados em exames sem hidratação prévia conforme protocolo.',
      'Registrar sinais de uremia (prurido, soluço, alteração de consciência).'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela (com gel separador). Não requer jejum rígido, mas recomenda-se repouso físico antes da coleta.',
    sources: 'Diretrizes KDIGO para Lesão Renal Aguda'
  },
  {
    id: 'ureia',
    name: 'Ureia',
    abbreviation: 'Ureia',
    category: 'bioquimica',
    shortDescription: 'Produto do metabolismo de proteínas, excretado pelos rins.',
    referenceRange: '15 – 50',
    unit: 'mg/dL',
    whatIs: 'A ureia é o principal resíduo nitrogenado derivado do catabolismo de proteínas no fígado através do ciclo da ureia. É excretada pelos rins, servindo como indicador secundário da função renal, embora seja influenciada pela dieta e estado de hidratação.',
    highMeaning: 'Uremia. Indica disfunção renal, desidratação (azotemia pré-renal), sangramento gastrointestinal alto (degradação do sangue) e dieta hiperproteica.',
    lowMeaning: 'Rara de importância clínica. Ocorre em hepatopatias graves (redução da síntese), desnutrição proteica e gravidez.',
    nursingCare: [
      'Avaliar estado de hidratação e ofertar líquidos se azotemia pré-renal.',
      'Observar sinais de encefalopatia urêmica em níveis muito elevados (confusão mental, flapping).',
      'Acompanhar aceitação dietética.',
      'Coletar sem hemólise.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela (com gel separador). Evitar hemólise durante a punção.',
    sources: 'Sociedade Brasileira de Nefrologia'
  },
  {
    id: 'potassio',
    name: 'Potássio',
    abbreviation: 'K+',
    category: 'bioquimica',
    shortDescription: 'Eletrólito essencial para a condução nervosa e ritmo cardíaco.',
    referenceRange: '3,5 – 5,0',
    unit: 'mEq/L',
    whatIs: 'O potássio é o principal cátion intracelular do corpo. É fundamental para o potencial de membrana celular em repouso, influenciando diretamente a excitabilidade elétrica do miocárdio, a condução nervosa e a contração muscular.',
    highMeaning: 'Hipercalemia. Pode ser causada por insuficiência renal crônica ou aguda, uso de poupadores de potássio, acidose metabólica grave, destruição celular maciça ou hemólise na coleta.',
    lowMeaning: 'Hipocalemia. Associada a perdas gastrointestinais (vômitos, diarreia), uso de diuréticos de alça (furosemida), alcalose metabólica ou baixa ingestão dietética.',
    criticalValues: '< 2,5 ou > 6,5 mEq/L',
    criticalValuesExplanation: 'Risco iminente de parada cardiorrespiratória em assistolia ou fibrilação ventricular.',
    nursingCare: [
      'Monitorar continuamente o ECG (procurar onda T apiculada em hipercalemia ou onda U/achatamento em hipocalemia).',
      'Nunca administrar potássio por via endovenosa direta (bolus) — risco de parada cardíaca fatal.',
      'Garantir infusão de potássio sempre diluído e preferencialmente em bomba de infusão contínua.',
      'Evitar garroteamento excessivo ou agitação do tubo na coleta para prevenir hemólise (falso elevado).'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela. A coleta deve ser limpa, evitando garroteamento demorado e flexão do braço, para prevenir hemólise celular.',
    sources: 'Suporte Avançado de Vida Cardiovascular (ACLS) / American Heart Association'
  },
  {
    id: 'sodio',
    name: 'Sódio',
    abbreviation: 'Na+',
    category: 'bioquimica',
    shortDescription: 'Cátion extracelular principal, controla o equilíbrio hídrico.',
    referenceRange: '135 – 145',
    unit: 'mEq/L',
    whatIs: 'O sódio é o cátion mais abundante no líquido extracelular. Desempenha papel primordial na manutenção da osmolaridade plasmática, regulação do volume intravascular e condução de impulsos elétricos no tecido nervoso e muscular.',
    highMeaning: 'Hipernatremia. Associada à perda de água livre superior à de sódio (desidratação, diabetes insipidus, sudorese profusa) ou administração excessiva de soluções salinas hipertônicas.',
    lowMeaning: 'Hiponatremia. Indica excesso relativo de água (hiper-hidratação, SIADH, insuficiência cardíaca congestiva) ou perda líquida de sódio.',
    criticalValues: '< 120 ou > 160 mEq/L',
    criticalValuesExplanation: 'Risco de edema cerebral e convulsões (em hiponatremia severa) ou desidratação neuronal e hemorragia cerebral (em hipernatremia severa).',
    nursingCare: [
      'Avaliar e registrar o nível de consciência e presença de tremores ou convulsões.',
      'Monitorar o balanço hídrico rigoroso e peso diário do paciente.',
      'Em hiponatremia severa, infundir NaCl hipertônico (se prescrito) com extremo rigor, respeitando velocidade para evitar mielinólise pontina.',
      'Controlar o volume de soro infundido.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela. Evitar colher no membro que está recebendo infusão de soro fisiológico.',
    sources: 'Consenso de Distúrbios Eletrolíticos da Sociedade Brasileira de Nefrologia'
  },
  {
    id: 'glicemia',
    name: 'Glicemia de Jejum',
    abbreviation: 'Glicose',
    category: 'bioquimica',
    shortDescription: 'Concentração de glicose no plasma após período de jejum.',
    referenceRange: '70 – 99',
    unit: 'mg/dL',
    whatIs: 'A glicose é o principal substrato energético celular do organismo humano. O exame mede a concentração plasmática de glicose após um período recomendado de jejum calórico de pelo menos 8 horas.',
    highMeaning: 'Hiperglicemia. Sugestiva de Diabetes Mellitus, intolerância à glicose, estresse metabólico agudo (sepse, infarto), uso de corticosteroides ou pancreatite.',
    lowMeaning: 'Hipoglicemia. Ocorre por dose excessiva de insulina ou antidiabéticos orais, jejum prolongado, consumo de álcool sem alimentação ou insulinoma.',
    criticalValues: '< 50 ou > 400 mg/dL',
    criticalValuesExplanation: 'Risco de coma hipoglicêmico e dano cerebral permanente (se < 50) ou Cetoacidose Diabética / Estado Hiperosmolar Hiperglicêmico (se > 400).',
    nursingCare: [
      'Em hipoglicemia grave (< 50 mg/dL) com paciente consciente, ofertar carboidrato de rápida absorção; se inconsciente, administrar glicose hipertônica EV conforme prescrição.',
      'Orientar o paciente a manter jejum de 8 a 12 horas antes da coleta.',
      'Monitorar sinais de cetoacidose em hiperglicemia extrema (hálito cetônico, respiração de Kussmaul, desidratação).',
      'Realizar monitorização frequente da glicemia capilar.'
    ],
    collectionCare: 'Tubo de tampa cinza (contendo fluoreto de sódio como anticoagulante e inibidor da glicólise) ou amarela com processamento rápido.',
    sources: 'Diretrizes da Sociedade Brasileira de Diabetes (SBD)'
  },
  {
    id: 'pcr',
    name: 'Proteína C Reativa',
    abbreviation: 'PCR',
    category: 'imunologia',
    shortDescription: 'Proteína de fase aguda, marcador de inflamação e infecção.',
    referenceRange: '< 5,0',
    unit: 'mg/L',
    whatIs: 'A Proteína C Reativa é uma proteína plasmática sintetizada pelo fígado em resposta à estimulação de citocinas (como IL-6) liberadas durante processos inflamatórios, infecções bacterianas ou lesões teciduais.',
    highMeaning: 'Inflamação ativa. Altamente elevada em infecções bacterianas agudas, sepse, doenças autoimunes ativas (Lúpus, Artrite Reumatóide), trauma, infarto do miocárdio ou neoplasias.',
    lowMeaning: 'Sem significado patológico conhecido. Valores baixos são considerados normais e indicativos de ausência de processo inflamatório agudo.',
    criticalValues: '> 100 mg/L',
    criticalValuesExplanation: 'Indica resposta inflamatória sistêmica grave ou infecção bacteriana invasiva severa em andamento.',
    nursingCare: [
      'Associar o resultado com o quadro clínico do paciente (sinais vitais, dor, curva térmica).',
      'Ficar alerta para sinais de sepse se a elevação for súbita e expressiva.',
      'Coletar amostra de forma asséptica.',
      'Garantir repouso do paciente se houver sintomas sistêmicos agudos.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela (com gel separador). Não exige jejum obrigatório.',
    sources: 'Sociedade Brasileira de Análises Clínicas / Guidelines Surviving Sepsis'
  },
  {
    id: 'vhs',
    name: 'Velocidade de Hemossedimentação',
    abbreviation: 'VHS',
    category: 'imunologia',
    shortDescription: 'Marcador inflamatório de fase aguda indireto.',
    referenceRange: '< 20 (Mulheres) | < 15 (Homens)',
    listReferenceRange: '< 15 – 20',
    unit: 'mm/h',
    whatIs: 'O VHS mede a velocidade com que os eritrócitos se sedimentam em uma coluna vertical de sangue em uma hora. É um marcador inflamatório indireto, influenciado pela concentração plasmática de proteínas de fase aguda.',
    highMeaning: 'Processos inflamatórios, infecções, colagenoses, vasculites (como arterite temporal) e neoplasias.',
    lowMeaning: 'Policitemia, anemia falciforme, esferocitose e hipofibrinogenemia.',
    nursingCare: [
      'Avaliar queixas osteoarticulares ou dor local.',
      'Entender que o VHS é um teste inespecífico e de resposta mais lenta que a PCR.',
      'Coletar em tubo adequado.',
      'Evitar garroteamento excessivo.'
    ],
    collectionCare: 'Tubo de tampa preta (citrato de sódio para VHS) ou roxa (EDTA) conforme especificação do laboratório.',
    sources: 'Sociedade Brasileira de Reumatologia'
  },
  {
    id: 'procalcitonina',
    name: 'Procalcitonina',
    abbreviation: 'PCT',
    category: 'imunologia',
    shortDescription: 'Marcador específico de infecção bacteriana e sepse.',
    referenceRange: '< 0,05',
    unit: 'ng/mL',
    whatIs: 'A procalcitonina é o pró-hormônio da calcitonina. Sob condições normais, é produzida nas células C da tireoide, mas em infecções bacterianas graves é liberada em grandes quantidades por tecidos extratireoidianos, servindo como marcador específico de resposta inflamatória de origem bacteriana.',
    highMeaning: 'Infecção bacteriana sistêmica ativa, sepse, choque séptico ou trauma grave recente.',
    lowMeaning: 'Baixo risco de infecção bacteriana sistêmica. Ajuda no desmame de antibióticos.',
    criticalValues: '> 2,0 ng/mL',
    criticalValuesExplanation: 'Forte indício de sepse bacteriana ou choque séptico, com alto risco de progressão rápida para disfunção orgânica.',
    nursingCare: [
      'Em caso de PCT elevada (> 2,0 ng/mL), monitorar sinais de choque séptico (hipotensão, perfusão lenta).',
      'Preparar e infundir antibióticos prescritos sem atraso (regra de 1 hora da sepse).',
      'Auxiliar no controle de balanço hídrico.',
      'Coletar culturas de sangue e outros sítios se prescrito.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela. Encaminhar rapidamente ao laboratório para preservação do peptídeo.',
    sources: 'Campanha de Sobrevivência à Sepse (Surviving Sepsis Campaign)'
  },
  {
    id: 'lactato',
    name: 'Lactato Sérico',
    abbreviation: 'Lactato',
    category: 'bioquimica',
    shortDescription: 'Marcador de hipoperfusão tecidual e metabolismo anaeróbico.',
    referenceRange: '0,5 – 2,0',
    unit: 'mmol/L',
    whatIs: 'O lactato é o produto final da glicólise anaeróbica. Sua elevação no sangue periférico reflete um desequilíbrio entre a oferta e a demanda de oxigênio celular, sendo o principal marcador de hipoxia tecidual e perfusão inadequada.',
    highMeaning: 'Hiperlactatemia / Acidose Láctica. Causada por estados de choque (séptico, cardiogênico, hipovolêmico), insuficiência hepática (redução da depuração) ou esforço físico extremo.',
    lowMeaning: 'Sem repercussão patológica. Valores normais indicam boa perfusão tecidual periférica e oxigenação celular adequada.',
    criticalValues: '> 4,0 mmol/L',
    criticalValuesExplanation: 'Hipoperfusão tecidual severa com risco acentuado de mortalidade em pacientes em estado crítico.',
    nursingCare: [
      'Em lactato crítico (> 4,0 mmol/L), garantir acesso calibroso e iniciar ressuscitação volêmica imediata com cristaloides conforme prescrição médica (30 mL/kg).',
      'Monitorar a Pressão Arterial Média (alvo > 65 mmHg) e débito urinário.',
      'Coletar a amostra sem garrotear o membro, ou soltar o garrote assim que o sangue fluir, para evitar acúmulo local de lactato (falso elevado).',
      'Repetir a dosagem em 2 a 4 horas para avaliar a depuração (clearance de lactato).'
    ],
    collectionCare: 'Tubo de tampa cinza (fluoreto) ou seringa heparinizada (gasometria). Evitar garroteamento prolongado e orientar o paciente a não fechar e abrir a mão repetidamente.',
    sources: 'Campanha de Sobrevivência à Sepse / Surviving Sepsis Campaign'
  },
  {
    id: 'gasometria-arterial',
    name: 'Gasometria Arterial',
    abbreviation: 'Gasometria',
    category: 'gasometria',
    shortDescription: 'Avaliação do equilíbrio ácido-base, pH e oxigenação sanguínea.',
    referenceRange: 'pH: 7,35-7,45 | pCO2: 35-45 | pO2: 80-100 | HCO3: 22-26 | BE: -2 a +2 | SatO2: >95%',
    listReferenceRange: 'Múltiplos',
    unit: 'Várias',
    whatIs: 'A gasometria arterial avalia o equilíbrio ácido-base sistêmico, o estado de oxigenação pulmonar e a eficácia da ventilação alveolar. O exame mede diretamente o pH plasmático, as pressões parciais de oxigênio (pO2) e gás carbônico (pCO2), e calcula o bicarbonato (HCO3) e a saturação de O2.',
    highMeaning: 'Alcalose (metabólica ou respiratória) se pH > 7,45. Retenção de CO2 (acidose respiratória por insuficiência respiratória crônica ou aguda) se pCO2 elevado.',
    lowMeaning: 'Acidose (metabólica ou respiratória) se pH < 7,35. Hipoxemia se pO2 baixo. Depleção de Bicarbonato se HCO3 baixo.',
    criticalValues: 'pH < 7,20 ou > 7,60 | pCO2 < 20 ou > 70 mmHg | pO2 < 50 mmHg',
    criticalValuesExplanation: 'Acidemia extrema com risco de colapso cardiovascular ou alcalemia extrema com arritmias. Insuficiência respiratória aguda grave.',
    nursingCare: [
      'Realizar o Teste de Allen modificado antes da punção da artéria radial para garantir circulação colateral pérvia.',
      'Puncionar a artéria (radial, braquial ou femoral) com ângulo de 45° a 90° usando seringa heparinizada.',
      'Após a coleta, realizar compressão local firme por pelo menos 5 minutos (ou 10 minutos se o paciente usar anticoagulante) para evitar hematomas.',
      'Garantir a eliminação completa de bolhas de ar da seringa e vedar a amostra imediatamente.'
    ],
    collectionCare: 'Seringa heparinizada específica para gasometria. Encaminhar imediatamente sob refrigeração se a análise demorar mais de 15 minutos.',
    sources: 'Consenso Brasileiro de Ventilação Mecânica / Diretrizes de Gasometria SBPT'
  },
  {
    id: 'eas',
    name: 'EAS / Urina Tipo 1',
    abbreviation: 'EAS',
    category: 'urinalise',
    shortDescription: 'Exame de urina que analisa características físicas, químicas e sedimentares.',
    referenceRange: 'Normal: Ausência de proteínas, nitrito, glicose. Leucócitos < 10.000/mL',
    listReferenceRange: 'Normal/Ausente',
    unit: 'Várias',
    whatIs: 'O exame de urina tipo 1 (EAS - Elementos Anormais e Sedimento) é um teste de triagem renal e metabólico. Analisa propriedades físicas (cor, densidade, aspecto), químicas (pH, proteínas, glicose, corpos cetônicos, bilirrubinas, nitrito e hemoglobina) e microscópicas (células epiteliais, leucócitos, hemácias, cilindros e cristais).',
    highMeaning: 'Presença de nitrito e leucocitúria elevada indica infecção do trato urinário (ITU). Proteinúria pode indicar nefropatia ou pré-eclampsia. Glicosúria indica hiperglicemia severa.',
    lowMeaning: 'Valores normais são a ausência de elementos patológicos e sedimentação microscópica limpa.',
    nursingCare: [
      'Orientar o paciente sobre a importância da higiene íntima rigorosa antes da coleta para evitar contaminação.',
      'Instruir a desprezar o primeiro jato de urina e coletar o jato médio.',
      'Entregar o frasco estéril devidamente identificado.',
      'Garantir envio da urina ao laboratório em até 2 horas ou refrigerar.'
    ],
    collectionCare: 'Coleta de jato médio em frasco estéril de boca larga. Para urina de cateter (sonda de demora), realizar a aspiração estéril no dispositivo próprio (nunca da bolsa coletora).',
    sources: 'Diretrizes de Infecção do Trato Urinário da Sociedade Brasileira de Urologia'
  },
  {
    id: 'tsh',
    name: 'TSH (Hormônio Tireoestimulante)',
    abbreviation: 'TSH',
    category: 'hormonios',
    shortDescription: 'Hormônio hipofisário que estimula a produção dos hormônios tireoidianos.',
    referenceRange: '0,4 – 4,5',
    unit: 'mUI/L',
    whatIs: 'O TSH é secretado pela adeno-hipófise e atua na glândula tireoide, estimulando a síntese e liberação de tiroxina (T4) e triotironina (T3). É o marcador mais sensível para diagnóstico e monitorização de disfunções tireoidianas.',
    highMeaning: 'Hipotireoidismo primário. Ocorre quando a tireoide não produz hormônios suficientes e a hipófise aumenta a secreção de TSH como compensação.',
    lowMeaning: 'Hipertireoidismo primário. Ocorre quando há produção autônoma elevada de T4/T3 na tireoide, bloqueando a secreção hipofisária de TSH por feedback negativo.',
    nursingCare: [
      'Verificar o horário da coleta: preferencialmente no início da manhã, pois os níveis de TSH têm variação diurna (ritmo circadiano).',
      'Questionar uso de medicamentos para tireoide (levotiroxina) e se o paciente tomou no dia (geralmente deve tomar após a coleta).',
      'Registrar queixas clínicas relacionadas (ganho de peso, frio, letargia vs. emagrecimento, taquicardia).',
      'Evitar coletas sob estresse agudo.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela (soro). Recomenda-se jejum de 4 horas.',
    sources: 'Diretrizes da Sociedade Brasileira de Endocrinologia e Metabologia (SBEM)'
  },
  {
    id: 't4-livre',
    name: 'T4 Livre (Tiroxina Livre)',
    abbreviation: 'T4L',
    category: 'hormonios',
    shortDescription: 'Fração ativa da tiroxina circulante, não ligada a proteínas.',
    referenceRange: '0,7 – 1,8',
    unit: 'ng/dL',
    whatIs: 'O T4 livre corresponde à fração metabolicamente ativa e não ligada às proteínas carreadoras plasmáticas (como TBG) da tiroxina. É o principal hormônio produzido pela tireoide, regulando o metabolismo celular.',
    highMeaning: 'Hipertireoidismo (doença de Graves, bócio multinodular) ou tireoidite aguda em fase inicial.',
    lowMeaning: 'Hipotireoidismo (tireoidite de Hashimoto) ou hipotireoidismo secundário por disfunção hipofisária.',
    nursingCare: [
      'Acompanhar a evolução clínica e correlacionar com o resultado do TSH.',
      'Garantir que o paciente sob uso de reposição hormonal colha o sangue ANTES de tomar a dose de levotiroxina.',
      'Verificar histórico de medicamentos que interferem (ex: amiodarona).',
      'Explicar os sintomas ao paciente.'
    ],
    collectionCare: 'Tubo de tampa vermelha ou amarela (soro). Jejum de 4 horas ou conforme recomendação local.',
    sources: 'Consenso da Sociedade Brasileira de Endocrinologia e Metabologia'
  }
];
