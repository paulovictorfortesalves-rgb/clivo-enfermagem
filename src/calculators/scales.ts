import type { CalculatorDefinition } from './types';

export const scaleCalculators: CalculatorDefinition[] = [
  {
    id: 'escala-glasgow',
    groupId: 'escalas',
    title: 'Escala de Glasgow',
    subtitle: 'Calculadora da escala de coma de Glasgow.',
    inputs: [
      {
        id: 'ocular',
        label: 'Abertura Ocular',
        type: 'select',
        options: [
          { label: 'Espontânea', value: 4 },
          { label: 'Ao chamado', value: 3 },
          { label: 'À dor', value: 2 },
          { label: 'Ausente', value: 1 }
        ]
      },
      {
        id: 'verbal',
        label: 'Resposta Verbal',
        type: 'select',
        options: [
          { label: 'Orientada', value: 5 },
          { label: 'Confusa', value: 4 },
          { label: 'Palavras inapropriadas', value: 3 },
          { label: 'Sons incompreensíveis', value: 2 },
          { label: 'Ausente', value: 1 }
        ]
      },
      {
        id: 'motora',
        label: 'Resposta Motora',
        type: 'select',
        options: [
          { label: 'Obedece comandos', value: 6 },
          { label: 'Localiza dor', value: 5 },
          { label: 'Retira à dor', value: 4 },
          { label: 'Flexão anormal', value: 3 },
          { label: 'Extensão anormal', value: 2 },
          { label: 'Ausente', value: 1 }
        ]
      }
    ],
    compute: ({ ocular, verbal, motora }) => {
      if (!ocular || !verbal || !motora) return null;
      const total = Number(ocular) + Number(verbal) + Number(motora);
      
      let classif = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';
      
      if (total >= 13) {
        classif = 'TCE Leve';
        tone = 'success';
      } else if (total >= 9) {
        classif = 'TCE Moderado';
        tone = 'warning';
      } else {
        classif = 'TCE Grave (Considerar IOT)';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'Abertura Ocular', value: String(ocular) },
          { label: 'Resposta Verbal', value: String(verbal) },
          { label: 'Resposta Motora', value: String(motora) },
          { label: 'Classificação', value: classif }
        ],
        interpretation: `Pontuação total de ${total}. ${classif}.`,
        primary: String(total),
        unit: 'pontos',
        tone
      };
    },
    tags: ['glasgow', 'escala']
  },
  {
    id: 'escala-braden',
    groupId: 'escalas',
    title: 'Escala de Braden',
    subtitle: 'Risco de Lesão por Pressão',
    inputs: [
      {
        id: 'sensorial',
        label: 'Percepção Sensorial',
        type: 'select',
        options: [
          { label: 'Total. Limitada', value: 1 },
          { label: 'Muito Limitada', value: 2 },
          { label: 'Levem. Limitada', value: 3 },
          { label: 'Nenhuma', value: 4 }
        ]
      },
      {
        id: 'umidade',
        label: 'Umidade',
        type: 'select',
        options: [
          { label: 'Const. Úmida', value: 1 },
          { label: 'Muito Úmida', value: 2 },
          { label: 'Ocasional', value: 3 },
          { label: 'Raramente', value: 4 }
        ]
      },
      {
        id: 'atividade',
        label: 'Atividade',
        type: 'select',
        options: [
          { label: 'Acamado', value: 1 },
          { label: 'Cadeira', value: 2 },
          { label: 'Anda ocasional', value: 3 },
          { label: 'Anda freq.', value: 4 }
        ]
      },
      {
        id: 'mobilidade',
        label: 'Mobilidade',
        type: 'select',
        options: [
          { label: 'Imóvel', value: 1 },
          { label: 'Mto Limitada', value: 2 },
          { label: 'Levem. Limitada', value: 3 },
          { label: 'Sem Limitação', value: 4 }
        ]
      },
      {
        id: 'nutricao',
        label: 'Nutrição',
        type: 'select',
        options: [
          { label: 'Muito Pobre', value: 1 },
          { label: 'Inadequada', value: 2 },
          { label: 'Adequada', value: 3 },
          { label: 'Excelente', value: 4 }
        ]
      },
      {
        id: 'friccao',
        label: 'Fricção e Cisalhamento',
        type: 'select',
        options: [
          { label: 'Problema', value: 1 },
          { label: 'Problema Potencial', value: 2 },
          { label: 'Nenhum Problema', value: 3 }
        ]
      }
    ],
    compute: ({ sensorial, umidade, atividade, mobilidade, nutricao, friccao }) => {
      if (!sensorial || !umidade || !atividade || !mobilidade || !nutricao || !friccao) return null;
      const total = Number(sensorial) + Number(umidade) + Number(atividade) + Number(mobilidade) + Number(nutricao) + Number(friccao);
      
      let classif = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';
      
      if (total <= 9) {
        classif = 'Risco Altíssimo';
        tone = 'danger';
      } else if (total <= 12) {
        classif = 'Risco Alto';
        tone = 'danger';
      } else if (total <= 14) {
        classif = 'Risco Moderado';
        tone = 'warning';
      } else if (total <= 18) {
        classif = 'Risco Leve';
        tone = 'warning';
      } else {
        classif = 'Sem Risco (ou Risco Mínimo)';
        tone = 'success';
      }

      return {
        details: [
          { label: 'Classificação', value: classif }
        ],
        interpretation: `Pontuação: ${total}. ${classif}. Intensificar mudança de decúbito e hidratação.`,
        primary: String(total),
        unit: 'pontos',
        tone
      };
    },
    tags: ['braden', 'escala']
  }
];
