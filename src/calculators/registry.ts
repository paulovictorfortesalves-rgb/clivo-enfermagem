import { antropometricCalculators } from './antropometric';
import { burnCalculators } from './burn';
import { criticalCalculators } from './critical';
import { medicationCalculators } from './medication';
import { obstetricCalculators } from './obstetric';
import { pediatricCalculators } from './pediatric';
import { renalCalculators } from './renal';
import { scaleCalculators } from './scales';
import { evolutionGenerators } from './evolutions';
import type { CalculatorDefinition } from './types';

export const allCalculators: CalculatorDefinition[] = [
  ...medicationCalculators,
  ...antropometricCalculators,
  ...renalCalculators,
  ...obstetricCalculators,
  ...pediatricCalculators,
  ...burnCalculators,
  ...criticalCalculators,
  ...scaleCalculators,
  ...evolutionGenerators
];

const calculatorById = new Map<string, CalculatorDefinition>();
for (const calc of allCalculators) {
  calculatorById.set(calc.id, calc);
}

export function getCalculatorById(id: string): CalculatorDefinition | undefined {
  return calculatorById.get(id);
}

export function getCalculatorsByGroup(groupId: string): CalculatorDefinition[] {
  return allCalculators.filter((calc) => calc.groupId === groupId);
}

export type { CalculatorDefinition } from './types';
