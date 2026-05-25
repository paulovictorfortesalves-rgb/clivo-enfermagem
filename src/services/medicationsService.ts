import { medicationGroups } from '../data/medications.seed';
import {
  getMedicationById,
  getMedications,
  importMedicationRecords,
  searchMedications,
  type MedicationSearchOptions
} from '../database/medications';
import { Medication } from '../types/medication';

export const medicationGroupOptions = medicationGroups;

export {
  getMedicationById,
  getMedications,
  searchMedications,
  type MedicationSearchOptions
};

export async function importMedicationsFromJson(json: unknown) {
  if (!Array.isArray(json)) {
    return { inserted: 0, skipped: 0, updated: 0 };
  }

  return importMedicationRecords(json as Medication[]);
}
