import type { AppIconName } from '../services/iconService';

export type EscalaGrupo = {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: AppIconName;
  scaleIds: string[];
};

export const escalasGrupos: EscalaGrupo[] = [
  {
    color: '#A78BFA',
    description: 'Avaliação do nível de consciência, sedação e função neurológica.',
    icon: 'pulse-outline',
    id: 'neurologicas',
    name: 'Neurológicas e Consciência',
    scaleIds: ['escala-glasgow', 'escala-avpu', 'escala-rass', 'escala-pupilar']
  },
  {
    color: '#F87171',
    description: 'Identificação precoce de piora clínica e risco de sepse.',
    icon: 'warning-outline',
    id: 'deterioracao',
    name: 'Deterioração Clínica e Sepse',
    scaleIds: ['escala-news2', 'escala-mews', 'escala-qsofa']
  },
  {
    color: '#F1D58A',
    description: 'Avaliação multidimensional da dor por faixa etária e contexto.',
    icon: 'flame-outline',
    id: 'dor',
    name: 'Dor',
    scaleIds: ['escala-eva', 'escala-evn', 'escala-flacc']
  },
  {
    color: '#49D3A0',
    description: 'Estratificação de risco para lesão por pressão.',
    icon: 'bandage-outline',
    id: 'lpp',
    name: 'Lesão por Pressão',
    scaleIds: ['escala-braden', 'escala-norton']
  },
  {
    color: '#FB923C',
    description: 'Avaliação de risco para quedas em adultos hospitalizados.',
    icon: 'walk-outline',
    id: 'quedas',
    name: 'Quedas',
    scaleIds: ['escala-morse']
  },
  {
    color: '#38BDF8',
    description: 'Vitalidade, idade gestacional e desconforto respiratório.',
    icon: 'happy-outline',
    id: 'pediatrica',
    name: 'Neonatal e Pediátrica',
    scaleIds: ['escala-apgar', 'escala-silverman-andersen']
  },
  {
    color: '#14B8A6',
    description: 'Funcionalidade, cognição e independência no idoso.',
    icon: 'accessibility-outline',
    id: 'geriatricas',
    name: 'Idoso e Funcionalidade',
    scaleIds: ['escala-katz', 'escala-lawton', 'escala-mmse']
  },
  {
    color: '#93C5FD',
    description: 'Avaliação de eliminações, via aérea e outros parâmetros clínicos.',
    icon: 'clipboard-outline',
    id: 'outras',
    name: 'Outras Avaliações',
    scaleIds: ['escala-bristol', 'escala-mallampati']
  }
];

const grupoByScaleId = new Map<string, EscalaGrupo>();
for (const grupo of escalasGrupos) {
  for (const scaleId of grupo.scaleIds) {
    grupoByScaleId.set(scaleId, grupo);
  }
}

export function getGrupoForScale(scaleId: string): EscalaGrupo | undefined {
  return grupoByScaleId.get(scaleId);
}
