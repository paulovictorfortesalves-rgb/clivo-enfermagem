export type CalculatorInputType = 'number' | 'select' | 'date';

export type CalculatorSelectOption = {
  label: string;
  value: number | string;
};

export type CalculatorInput = {
  id: string;
  label: string;
  unit?: string;
  hint?: string;
  type: CalculatorInputType;
  options?: CalculatorSelectOption[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
};

export type CalculatorResultDetail = {
  label: string;
  value: string;
};

export type CalculatorResultTone = 'default' | 'success' | 'warning' | 'danger';

export type CalculatorResult = {
  primary: string;
  unit?: string;
  interpretation?: string;
  tone?: CalculatorResultTone;
  details?: CalculatorResultDetail[];
};

export type CalculatorValues = Record<string, number | string>;

export type CalculatorDefinition = {
  id: string;
  groupId: string;
  title: string;
  subtitle: string;
  inputs: CalculatorInput[];
  compute: (values: CalculatorValues) => CalculatorResult | null;
  whenToUse?: string;
  formula?: string;
  howItWorks?: string;
  notes?: string;
  tags?: string[];
};
