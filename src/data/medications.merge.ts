import { Medication } from '../types/medication';

export function mergeMedications(
  baseMedications: Medication[],
  reviewedMedications: Medication[]
) {
  const merged = new Map(baseMedications.map((medication) => [medication.id, medication]));

  for (const reviewed of reviewedMedications) {
    const base = merged.get(reviewed.id);

    merged.set(reviewed.id, base ? mergeMedication(base, reviewed) : reviewed);
  }

  return Array.from(merged.values());
}

function mergeMedication(base: Medication, reviewed: Medication): Medication {
  return {
    ...base,
    ...reviewed,
    fontesClinicas: {
      ...(base.fontesClinicas ?? {}),
      ...(reviewed.fontesClinicas ?? {})
    },
    nomesComerciais: reviewed.nomesComerciais ?? base.nomesComerciais,
      tags: Array.from(new Set([...(base.tags ?? []), ...(reviewed.tags ?? [])]))
    };
  }
