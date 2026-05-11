import { PatientProfileName } from './content';

export type CalculatorInputKind = 'number' | 'date' | 'select';

export type CalculatorInput = {
  id: string;
  label: string;
  kind: CalculatorInputKind;
  unit?: string;
  required?: boolean;
  options?: Array<{
    label: string;
    value: string;
  }>;
};

export type CalculatorDefinition = {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  patientProfile?: PatientProfileName;
  inputs: CalculatorInput[];
  resultLabel: string;
  disclaimer: string;
  relatedItemId?: string;
};
