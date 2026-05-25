import Ionicons from '@expo/vector-icons/Ionicons';

export type IoniconName = keyof typeof Ionicons.glyphMap;

export const lightColors = {
  background: '#F8FAFC',
  backgroundAlt: '#FFFFFF',
  card: '#FFFFFF',
  text: '#111827',
  textSoft: '#64748B',
  muted: '#94A3B8',
  border: '#E5E7EB',
  teal: '#14B8A6',
  tealSoft: '#49D3A0',
  darkTop: '#071014',
  danger: '#DC2626',
  warning: '#D97706',
  gold: '#D6A84F'
};

export const lightShadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.05,
  shadowRadius: 8,
  elevation: 2
};

export const darkShadow = {
  shadowColor: '#020617',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.12,
  shadowRadius: 10,
  elevation: 0
};

export type AreaVisual = {
  icon: IoniconName;
  iconBg: string;
  iconColor: string;
  categoryColor: string;
  subtitle: string;
};

export const areaVisuals: Record<string, AreaVisual> = {
  evolucoes: {
    categoryColor: '#14B8A6',
    icon: 'document-text-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    subtitle: 'Registros e modelos'
  },
  admissoes: {
    categoryColor: '#8B5CF6',
    icon: 'person-add-outline',
    iconBg: '#EFE4FF',
    iconColor: '#8B5CF6',
    subtitle: 'Admissoes e triagens'
  },
  altas: {
    categoryColor: '#D97706',
    icon: 'bed-outline',
    iconBg: '#FFF1D6',
    iconColor: '#D97706',
    subtitle: 'Altas e desfechos'
  },
  anotacoes: {
    categoryColor: '#E11D48',
    icon: 'clipboard-outline',
    iconBg: '#FFE2E2',
    iconColor: '#E11D48',
    subtitle: 'Registros rapidos'
  },
  calculadoras: {
    categoryColor: '#2563EB',
    icon: 'calculator-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Calculos essenciais'
  },
  escalas: {
    categoryColor: '#7C3AED',
    icon: 'bar-chart-outline',
    iconBg: '#F0E5FF',
    iconColor: '#7C3AED',
    subtitle: 'Avaliacoes clinicas'
  },
  procedimentos: {
    categoryColor: '#14B8A6',
    icon: 'medical-outline',
    iconBg: '#DDF8EF',
    iconColor: '#14B8A6',
    subtitle: 'Passo a passo'
  },
  medicamentos: {
    categoryColor: '#2563EB',
    icon: 'medkit-outline',
    iconBg: '#E3F2FF',
    iconColor: '#2563EB',
    subtitle: 'Consulta segura'
  },
  protocolos: {
    categoryColor: '#DC2626',
    icon: 'shield-checkmark-outline',
    iconBg: '#FFE2E2',
    iconColor: '#DC2626',
    subtitle: 'Condutas e rotinas'
  },
  vacinacao: {
    categoryColor: '#22C55E',
    icon: 'shield-checkmark-outline',
    iconBg: '#DCFCE7',
    iconColor: '#22C55E',
    subtitle: 'Calendário e vacinas'
  },
  exames: {
    categoryColor: '#14B8A6',
    icon: 'flask-outline',
    iconBg: '#E6FFFA',
    iconColor: '#14B8A6',
    subtitle: 'Interpretação e valores'
  },
  diagnosticos: {
    categoryColor: '#10B981',
    icon: 'pulse-outline',
    iconBg: '#E6F4EA',
    iconColor: '#10B981',
    subtitle: 'Raciocínio clínico'
  }
};

export const darkAreaVisuals: Record<string, AreaVisual> = {
  evolucoes: {
    categoryColor: '#5EEAD4',
    icon: 'document-text-outline',
    iconBg: 'rgba(20, 184, 166, 0.14)',
    iconColor: '#5EEAD4',
    subtitle: 'Registros e modelos'
  },
  admissoes: {
    categoryColor: '#C4B5FD',
    icon: 'person-add-outline',
    iconBg: 'rgba(139, 92, 246, 0.16)',
    iconColor: '#C4B5FD',
    subtitle: 'Admissoes e triagens'
  },
  altas: {
    categoryColor: '#FCD34D',
    icon: 'bed-outline',
    iconBg: 'rgba(245, 158, 11, 0.16)',
    iconColor: '#FCD34D',
    subtitle: 'Altas e desfechos'
  },
  anotacoes: {
    categoryColor: '#FDA4AF',
    icon: 'clipboard-outline',
    iconBg: 'rgba(244, 63, 94, 0.16)',
    iconColor: '#FDA4AF',
    subtitle: 'Registros rapidos'
  },
  calculadoras: {
    categoryColor: '#93C5FD',
    icon: 'calculator-outline',
    iconBg: 'rgba(37, 99, 235, 0.16)',
    iconColor: '#93C5FD',
    subtitle: 'Calculos essenciais'
  },
  escalas: {
    categoryColor: '#C4B5FD',
    icon: 'bar-chart-outline',
    iconBg: 'rgba(124, 58, 237, 0.16)',
    iconColor: '#C4B5FD',
    subtitle: 'Avaliacoes clinicas'
  },
  procedimentos: {
    categoryColor: '#5EEAD4',
    icon: 'medical-outline',
    iconBg: 'rgba(20, 184, 166, 0.14)',
    iconColor: '#5EEAD4',
    subtitle: 'Passo a passo'
  },
  medicamentos: {
    categoryColor: '#93C5FD',
    icon: 'medkit-outline',
    iconBg: 'rgba(37, 99, 235, 0.16)',
    iconColor: '#93C5FD',
    subtitle: 'Consulta segura'
  },
  protocolos: {
    categoryColor: '#FCA5A5',
    icon: 'shield-checkmark-outline',
    iconBg: 'rgba(220, 38, 38, 0.16)',
    iconColor: '#FCA5A5',
    subtitle: 'Condutas e rotinas'
  },
  vacinacao: {
    categoryColor: '#4ADE80',
    icon: 'shield-checkmark-outline',
    iconBg: 'rgba(34, 197, 94, 0.16)',
    iconColor: '#4ADE80',
    subtitle: 'Calendário e vacinas'
  },
  exames: {
    categoryColor: '#2DD4BF',
    icon: 'flask-outline',
    iconBg: 'rgba(20, 184, 166, 0.14)',
    iconColor: '#2DD4BF',
    subtitle: 'Interpretação e valores'
  },
  diagnosticos: {
    categoryColor: '#34D399',
    icon: 'pulse-outline',
    iconBg: 'rgba(16, 185, 129, 0.14)',
    iconColor: '#34D399',
    subtitle: 'Raciocínio clínico'
  }
};

const typeToAreaId: Record<string, string> = {
  admissao: 'admissoes',
  alta: 'altas',
  anotacao: 'anotacoes',
  calculo: 'calculadoras',
  calculadora: 'calculadoras',
  escala: 'escalas',
  evolucao: 'evolucoes',
  medicamento: 'medicamentos',
  procedimento: 'procedimentos',
  protocolo: 'protocolos',
  vacina: 'vacinacao',
  exame: 'exames'
};

export function getAreaVisual(
  areaId?: string | null,
  fallbackColor = lightColors.teal,
  mode: 'light' | 'dark' = 'light'
): AreaVisual {
  const visuals = mode === 'dark' ? darkAreaVisuals : areaVisuals;

  if (areaId && visuals[areaId]) {
    return visuals[areaId];
  }

  return {
    categoryColor: fallbackColor,
    icon: 'folder-open-outline',
    iconBg: mode === 'dark' ? 'rgba(20, 184, 166, 0.14)' : '#E0F2FE',
    iconColor: fallbackColor,
    subtitle: 'Consulta pratica'
  };
}

export function getAreaVisualFromItem(item: {
  category_id?: string | null;
  category_color?: string | null;
  type?: string | null;
}, mode: 'light' | 'dark' = 'light') {
  const areaId = item.category_id ?? (item.type ? typeToAreaId[item.type] : undefined);
  return getAreaVisual(areaId, item.category_color ?? lightColors.teal, mode);
}
