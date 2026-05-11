import type { AppIconName } from '../services/iconService';

export type CalculadoraGrupo = {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: AppIconName;
  calculatorIds: string[];
};

export const calculadorasGrupos: CalculadoraGrupo[] = [
  {
    color: '#14B8A6',
    description: 'Gotejamento, dose por peso e diluição de medicamentos.',
    icon: 'medkit-outline',
    id: 'medicacao',
    name: 'Medicação',
    calculatorIds: ['calc-gotejamento', 'calc-microgotejamento', 'calc-dose-peso', 'calc-diluicao']
  },
  {
    color: '#F1D58A',
    description: 'IMC, peso ideal e superfície corporal.',
    icon: 'body-outline',
    id: 'antropometria',
    name: 'Antropometria',
    calculatorIds: ['calc-imc', 'calc-peso-ideal', 'calc-superficie-corporal']
  },
  {
    color: '#38BDF8',
    description: 'Função renal e balanço hidroeletrolítico.',
    icon: 'water-outline',
    id: 'renal',
    name: 'Renal e Hídrico',
    calculatorIds: ['calc-clearance-creatinina', 'calc-balanco-hidrico']
  },
  {
    color: '#F472B6',
    description: 'Idade gestacional e data provável do parto.',
    icon: 'heart-circle-outline',
    id: 'obstetrica',
    name: 'Obstétrica',
    calculatorIds: ['calc-idade-gestacional', 'calc-dpp']
  },
  {
    color: '#93C5FD',
    description: 'Necessidade hídrica e doses pediátricas por peso.',
    icon: 'happy-outline',
    id: 'pediatrica',
    name: 'Pediátrica e Neonatal',
    calculatorIds: ['calc-holliday-segar', 'calc-dose-pediatrica']
  },
  {
    color: '#FB923C',
    description: 'Reposição volêmica em grandes queimados.',
    icon: 'flame-outline',
    id: 'queimadura',
    name: 'Queimadura',
    calculatorIds: ['calc-parkland']
  },
  {
    color: '#F87171',
    description: 'Avaliação hemodinâmica e respiratória em pacientes críticos.',
    icon: 'pulse-outline',
    id: 'criticos',
    name: 'UTI e Críticos',
    calculatorIds: ['calc-pam', 'calc-pao2-fio2', 'calc-choque-index']
  }
];

const grupoByCalculatorId = new Map<string, CalculadoraGrupo>();
for (const grupo of calculadorasGrupos) {
  for (const calculatorId of grupo.calculatorIds) {
    grupoByCalculatorId.set(calculatorId, grupo);
  }
}

export function getGrupoForCalculator(calculatorId: string): CalculadoraGrupo | undefined {
  return grupoByCalculatorId.get(calculatorId);
}
