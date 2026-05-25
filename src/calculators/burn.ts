import type { CalculatorDefinition } from './types';

export const burnCalculators: CalculatorDefinition[] = [
  {
    id: 'calc-parkland',
    groupId: 'queimadura',
    title: 'Fórmula de Parkland',
    subtitle: 'Reposição volêmica nas primeiras 24h em grandes queimados.',
    inputs: [
      {
        id: 'peso',
        label: 'Peso do paciente',
        placeholder: '70',
        type: 'number',
        unit: 'kg'
      },
      {
        hint: 'Superfície corporal queimada (II e III grau)',
        id: 'scq',
        label: 'SCQ',
        max: 100,
        min: 0,
        placeholder: '30',
        type: 'number',
        unit: '%'
      }
    ],
    compute: ({ peso: p, scq: s }) => {
      const peso = Number(p);
      const scq = Number(s);
      if (!peso || !scq) return null;
      if (peso <= 0 || scq <= 0 || scq > 100) return null;
      const volumeTotal = 4 * peso * scq;
      const primeiras8h = volumeTotal / 2;
      const seguintes16h = volumeTotal / 2;
      const ml8h = Math.round(primeiras8h / 8);
      const ml16h = Math.round(seguintes16h / 16);

      return {
        details: [
          { label: 'Total 24h', value: `${Math.round(volumeTotal)} mL` },
          { label: 'Primeiras 8h (50%)', value: `${Math.round(primeiras8h)} mL (${ml8h} mL/h)` },
          { label: '16h seguintes (50%)', value: `${Math.round(seguintes16h)} mL (${ml16h} mL/h)` }
        ],
        interpretation: `Volume total a infundir nas primeiras 24h: ${Math.round(volumeTotal)} mL de Ringer Lactato. Iniciar contagem do horário da queimadura.`,
        primary: `${Math.round(volumeTotal)}`,
        tone: 'success',
        unit: 'mL em 24h'
      };
    },
    formula: 'Volume (mL) = 4 × Peso (kg) × SCQ (%)',
    howItWorks: 'Calcula a reposição volêmica em queimaduras de 2º e 3º grau, infundindo Ringer Lactato em 24h: metade nas primeiras 8 horas, metade nas 16 horas seguintes.',
    whenToUse: 'Queimaduras com SCQ ≥20% (adultos) ou ≥10% (crianças/idosos). Iniciar imediatamente após a estabilização da via aérea.',
    notes: 'Considerar apenas queimaduras de 2º e 3º grau (não contar 1º grau). Ajustar pela diurese (alvo 0,5-1 mL/kg/h em adultos, 1 mL/kg/h em crianças).',
    tags: ['parkland', 'queimadura', 'reposição volêmica', 'ringer']
  }
];
