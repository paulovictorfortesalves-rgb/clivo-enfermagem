import { patientProfileIcons } from './patientProfileIcons';

export function getPatientProfileIcon(profileIdOrName: string) {
  if (!profileIdOrName) return patientProfileIcons.outro;

  const key = profileIdOrName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (key.includes('gestante')) return patientProfileIcons.gestante;
  if (key.includes('rn') || key.includes('recem') || key.includes('nascido')) return patientProfileIcons.rn;
  if (key.includes('idoso')) return patientProfileIcons.idoso;
  if (key.includes('adulto')) return patientProfileIcons.adulto;
  if (key.includes('crianca') || key.includes('pediatri')) return patientProfileIcons.crianca;
  if (key.includes('puerpera')) return patientProfileIcons.puerpera;

  return patientProfileIcons.outro;
}
