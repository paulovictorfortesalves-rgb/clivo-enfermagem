import type { CalculatorDefinition } from './types';

export const renalCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-clearance-creatinina',
    groupId: 'renal',
    title: 'Clearance de Creatinina (Cockcroft-Gault)',
    subtitle: 'Estimativa da função renal por fórmula clínica.',
    inputs: [
      {
        id: 'idade',
        label: 'Idade',
        placeholder: '65',
        type: 'number',
        unit: 'anos'
      },
      {
        id: 'peso',
        label: 'Peso',
        placeholder: '70',
        type: 'number',
        unit: 'kg'
      },
      {
        hint: 'Creatinina sérica do exame',
        id: 'creatinina',
        label: 'Creatinina sérica',
        placeholder: '1.0',
        type: 'number',
        unit: 'mg/dL'
      },
      {
        id: 'sexo',
        label: 'Sexo biológico',
        options: [
          { label: 'Masculino', value: 1 },
          { label: 'Feminino', value: 2 }
        ],
        type: 'select'
      }
    ],
    compute: ({ idade: i, peso: p, creatinina: c, sexo: s }) => {
      const idade = Number(i);
      const peso = Number(p);
      const creatinina = Number(c);
      const sexo = Number(s);
      if (!idade || !peso || !creatinina || !sexo) return null;
      if (idade <= 0 || peso <= 0 || creatinina <= 0) return null;
      let clcr = ((140 - idade) * peso) / (72 * creatinina);
      if (sexo === 2) clcr *= 0.85;

      let classificacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'default';

      if (clcr >= 90) {
        classificacao = 'Função renal normal (G1)';
        tone = 'success';
      } else if (clcr >= 60) {
        classificacao = 'Levemente reduzida (G2)';
        tone = 'success';
      } else if (clcr >= 45) {
        classificacao = 'Reduzida leve a moderada (G3a)';
        tone = 'warning';
      } else if (clcr >= 30) {
        classificacao = 'Reduzida moderada a grave (G3b)';
        tone = 'warning';
      } else if (clcr >= 15) {
        classificacao = 'Gravemente reduzida (G4)';
        tone = 'danger';
      } else {
        classificacao = 'Falência renal (G5)';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'Classificação KDIGO', value: classificacao },
          { label: 'Idade', value: `${idade} anos` },
          { label: 'Sexo', value: sexo === 1 ? 'Masculino' : 'Feminino' }
        ],
        interpretation: `Clearance estimado em ${clcr.toFixed(1)} mL/min. Ajustar doses de medicações nefrotóxicas e de excreção renal.`,
        primary: clcr.toFixed(1),
        tone,
        unit: 'mL/min'
      };
    },
    formula: 'ClCr = ((140 − idade) × peso) ÷ (72 × Cr sérica) × 0,85 se mulher',
    howItWorks: 'Estima a taxa de filtração glomerular a partir de idade, peso, sexo e creatinina sérica. É a fórmula histórica para ajuste de doses em bulas.',
    whenToUse: 'Ajuste de doses de antibióticos, anticoagulantes, contrastes e drogas de excreção renal. Estadiamento da Doença Renal Crônica.',
    notes: 'Em obesos e edemaciados, considerar peso ideal. CKD-EPI é mais acurada para TFG, mas Cockcroft-Gault ainda é usada para ajuste de doses.',
    tags: ['clearance', 'creatinina', 'cockcroft', 'função renal', 'drc']
  },
  {
    id: 'calc-balanco-hidrico',
    groupId: 'renal',
    title: 'Balanço Hídrico',
    subtitle: 'Diferença entre entradas e saídas em 24 horas.',
    inputs: [
      {
        hint: 'Soros, dieta, medicações, água VO',
        id: 'entradas',
        label: 'Total de entradas',
        placeholder: '2500',
        type: 'number',
        unit: 'mL'
      },
      {
        hint: 'Diurese, drenos, vômito, fezes líquidas',
        id: 'saidas',
        label: 'Total de saídas',
        placeholder: '2000',
        type: 'number',
        unit: 'mL'
      }
    ],
    compute: ({ entradas: e, saidas: s }) => {
      if (e == null || s == null) return null;
      const entradas = Number(e);
      const saidas = Number(s);
      if (entradas < 0 || saidas < 0) return null;
      const balanco = entradas - saidas;
      const positivo = balanco > 0;
      const sinal = positivo ? '+' : balanco < 0 ? '−' : '';
      const valorAbs = Math.abs(balanco);

      let interpretacao = '';
      let tone: 'default' | 'success' | 'warning' | 'danger' = 'success';

      if (valorAbs <= 500) {
        interpretacao = 'Balanço equilibrado, dentro de variação fisiológica.';
        tone = 'success';
      } else if (valorAbs <= 1500) {
        interpretacao = positivo
          ? 'Balanço positivo moderado. Avaliar sinais de hipervolemia (edema, dispneia, ganho de peso).'
          : 'Balanço negativo moderado. Avaliar sinais de desidratação (mucosas secas, hipotensão, oligúria).';
        tone = 'warning';
      } else {
        interpretacao = positivo
          ? 'Balanço positivo importante. Risco de congestão, edema pulmonar.'
          : 'Balanço negativo importante. Risco de choque hipovolêmico, IRA pré-renal.';
        tone = 'danger';
      }

      return {
        details: [
          { label: 'Entradas', value: `${entradas} mL` },
          { label: 'Saídas', value: `${saidas} mL` }
        ],
        interpretation: interpretacao,
        primary: `${sinal}${valorAbs}`,
        tone,
        unit: 'mL'
      };
    },
    formula: 'Balanço Hídrico = Total de Entradas − Total de Saídas',
    howItWorks: 'Soma todos os volumes administrados (VO, EV, dieta, medicações) e subtrai todas as perdas mensuráveis (diurese, drenos, sondas, vômitos).',
    whenToUse: 'Pacientes em UTI, pós-operatórios, ICC, IRA, queimados, gestantes pré-eclâmpticas e em diálise.',
    notes: 'Considerar perdas insensíveis (~10 mL/kg/dia) em pacientes febris ou com taquipneia. Pesar diariamente complementa o balanço.',
    tags: ['balanço hídrico', 'entradas', 'saídas', 'uti']
  }
];
