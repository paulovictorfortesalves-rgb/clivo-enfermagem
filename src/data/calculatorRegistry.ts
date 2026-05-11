import { CalculatorDefinition } from '../types/calculator';

export const calculatorRegistry: CalculatorDefinition[] = [
  {
    categoryId: 'calculadoras',
    disclaimer: 'Conferir prescrição, unidade de medida, equipo e protocolo institucional antes de aplicar.',
    id: 'gotejamento',
    inputs: [
      {
        id: 'volumeMl',
        kind: 'number',
        label: 'Volume',
        required: true,
        unit: 'mL'
      },
      {
        id: 'tempoMin',
        kind: 'number',
        label: 'Tempo',
        required: true,
        unit: 'min'
      },
      {
        id: 'fatorEquipo',
        kind: 'number',
        label: 'Fator do equipo',
        required: true,
        unit: 'gotas/mL'
      }
    ],
    patientProfile: 'Adulto',
    relatedItemId: 'calculo-gotejamento',
    resultLabel: 'Gotas por minuto',
    subtitle: 'Volume, tempo e fator do equipo.',
    title: 'Cálculo de gotejamento'
  },
  {
    categoryId: 'calculadoras',
    disclaimer: 'Usar como estimativa e confirmar com cartão de pré-natal, USG e avaliação obstétrica.',
    id: 'ig-dum-dpp',
    inputs: [
      {
        id: 'dum',
        kind: 'date',
        label: 'DUM',
        required: true
      },
      {
        id: 'dataReferencia',
        kind: 'date',
        label: 'Data de referência',
        required: true
      }
    ],
    patientProfile: 'Gestante',
    relatedItemId: 'ig-dum-dpp',
    resultLabel: 'IG e DPP estimadas',
    subtitle: 'Estimativa pela data da última menstruação.',
    title: 'IG / DUM / DPP'
  }
];

export function getCalculatorDefinitions() {
  return calculatorRegistry;
}

export function getCalculatorDefinition(calculatorId: string) {
  return calculatorRegistry.find((calculator) => calculator.id === calculatorId) ?? null;
}
