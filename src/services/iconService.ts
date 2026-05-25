import Ionicons from '@expo/vector-icons/Ionicons';
import type { ImageSourcePropType } from 'react-native';
import { patientProfileIcons as patientProfileImageAssets } from '../assets/icons/patientProfiles/patientProfileIcons';

export type AppIconName = keyof typeof Ionicons.glyphMap;
export type AppImageIconSource = ImageSourcePropType;

const patientProfileImageIcons = {
  adulto: patientProfileImageAssets.adulto,
  crianca: patientProfileImageAssets.crianca,
  gestante: patientProfileImageAssets.gestante,
  idoso: patientProfileImageAssets.idoso,
  puerpera: patientProfileImageAssets.puerpera,
  rn: patientProfileImageAssets.rn,
  outro: patientProfileImageAssets.outro,
  'outro perfil': patientProfileImageAssets.outro
} satisfies Record<string, AppImageIconSource>;


const categoryIcons: Record<string, AppIconName> = {
  admissoes: 'person-add-outline',
  altas: 'bed-outline',
  anotacoes: 'clipboard-outline',
  calculadoras: 'calculator-outline',
  evolucoes: 'document-text-outline',
  escalas: 'bar-chart-outline',
  medicamentos: 'medkit-outline',
  procedimentos: 'medical-outline',
  protocolos: 'shield-checkmark-outline',
  vacinacao: 'shield-checkmark-outline'
};

const patientProfileIcons: Record<string, AppIconName> = {
  adulto: 'person-outline',
  crianca: 'happy-outline',
  gestante: 'heart-circle-outline',
  idoso: 'accessibility-outline',
  puerpera: 'rose-outline',
  rn: 'body-outline'
};

export function getCategoryIcon(categoryId: string): AppIconName {
  return categoryIcons[categoryId] ?? 'folder-open-outline';
}

export function getPatientProfileIcon(profileId: string): AppIconName {
  return patientProfileIcons[normalizeIconKey(profileId)] ?? 'person-outline';
}

export function getPatientProfileImageIcon(
  profileId: string | null | undefined
): AppImageIconSource | undefined {
  return getImageIcon(patientProfileImageIcons, profileId);
}

export function getContentTypeIcon(type: string): AppIconName {
  const normalized = normalizeIconKey(type);

  if (normalized.includes('evolucao') || normalized.includes('admissao')) {
    return 'document-text-outline';
  }

  if (normalized.includes('alta')) {
    return 'exit-outline';
  }

  if (normalized.includes('anotacao')) {
    return 'create-outline';
  }

  if (normalized.includes('calculadora') || normalized.includes('calculo')) {
    return 'calculator-outline';
  }

  if (normalized.includes('medicamento')) {
    return 'medkit-outline';
  }

  if (normalized.includes('procedimento')) {
    return 'medical-outline';
  }

  if (normalized.includes('protocolo') || normalized.includes('vacina')) {
    return 'shield-checkmark-outline';
  }

  if (normalized.includes('escala')) {
    return 'stats-chart-outline';
  }

  if (normalized.includes('consulta')) {
    return 'search-outline';
  }

  return 'document-text-outline';
}

function getImageIcon(
  icons: Record<string, AppImageIconSource>,
  key: string | null | undefined
) {
  if (!key) {
    return undefined;
  }

  return icons[normalizeIconKey(key)];
}

function normalizeIconKey(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
