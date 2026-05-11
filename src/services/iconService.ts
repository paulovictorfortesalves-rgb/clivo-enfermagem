import Ionicons from '@expo/vector-icons/Ionicons';
import type { ImageSourcePropType } from 'react-native';

export type AppIconName = keyof typeof Ionicons.glyphMap;
export type AppImageIconSource = ImageSourcePropType;

const appImageIcons = {
  areas: require('../../assets/icones/areas.png'),
  chat: require('../../assets/icones/chat.png'),
  dama: require('../../assets/icones/dama.png'),
  inicio: require('../../assets/icones/inicio.png'),
  mais: require('../../assets/icones/mais.png')
} satisfies Record<string, AppImageIconSource>;

export type AppImageIconId = keyof typeof appImageIcons;

const categoryImageIcons = {
  admissoes: require('../../assets/icones/admissão.png'),
  altas: require('../../assets/icones/altas.png'),
  anotacoes: require('../../assets/icones/anotações.png'),
  calculadoras: require('../../assets/icones/calculadoras.png'),
  evolucoes: require('../../assets/icones/evoluções.png'),
  escalas: require('../../assets/icones/escalas.png'),
  medicamentos: require('../../assets/icones/medicamentos.png'),
  procedimentos: require('../../assets/icones/procedimentos.png'),
  protocolos: require('../../assets/icones/protocolos.png')
} satisfies Record<string, AppImageIconSource>;

const patientProfileImageIcons = {
  adulto: require('../../assets/icones/adulto.png'),
  crianca: require('../../assets/icones/criança.png'),
  gestante: require('../../assets/icones/gestante.png'),
  idoso: require('../../assets/icones/idoso.png'),
  puerpera: require('../../assets/icones/puérpera.png'),
  rn: require('../../assets/icones/RN.png')
} satisfies Record<string, AppImageIconSource>;


const categoryIcons: Record<string, AppIconName> = {
  admissoes: 'enter-outline',
  altas: 'exit-outline',
  anotacoes: 'create-outline',
  calculadoras: 'calculator-outline',
  evolucoes: 'document-text-outline',
  escalas: 'stats-chart-outline',
  medicamentos: 'medkit-outline',
  procedimentos: 'medical-outline',
  protocolos: 'shield-checkmark-outline'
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

export function getCategoryImageIcon(
  categoryId: string | null | undefined
): AppImageIconSource | undefined {
  return getImageIcon(categoryImageIcons, categoryId);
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

  if (normalized.includes('protocolo')) {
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

export function getContentTypeImageIcon(
  type: string | null | undefined
): AppImageIconSource | undefined {
  const normalized = normalizeIconKey(type ?? '');

  if (normalized.includes('evolucao')) {
    return categoryImageIcons.evolucoes;
  }

  if (normalized.includes('admissao')) {
    return categoryImageIcons.admissoes;
  }

  if (normalized.includes('alta')) {
    return categoryImageIcons.altas;
  }

  if (normalized.includes('anotacao')) {
    return categoryImageIcons.anotacoes;
  }

  if (normalized.includes('calculadora') || normalized.includes('calculo')) {
    return categoryImageIcons.calculadoras;
  }

  if (normalized.includes('medicamento')) {
    return categoryImageIcons.medicamentos;
  }

  if (normalized.includes('procedimento')) {
    return categoryImageIcons.procedimentos;
  }

  if (normalized.includes('protocolo')) {
    return categoryImageIcons.protocolos;
  }

  if (normalized.includes('escala')) {
    return categoryImageIcons.escalas;
  }

  return undefined;
}

export function getAppImageIcon(
  iconId: AppImageIconId | string
): AppImageIconSource | undefined {
  return getImageIcon(appImageIcons, iconId);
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
