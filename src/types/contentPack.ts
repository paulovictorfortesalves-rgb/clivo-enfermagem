import { Category, ClinicalItem, PatientProfile } from './content';

export type ContentPackStatus = 'bundled' | 'installed' | 'available';

export type ContentPackManifest = {
  id: string;
  title: string;
  version: string;
  description: string;
  status: ContentPackStatus;
};

export type CategoryMigration = {
  from: string;
  to: string;
};

export type ContentPack = ContentPackManifest & {
  categories: Category[];
  categoryMigrations?: CategoryMigration[];
  items: ClinicalItem[];
  patientProfiles: PatientProfile[];
  retiredCategoryIds?: string[];
  retiredItemIds?: string[];
};

export type InstalledContentState = {
  activePackId: string;
  activeVersion: string;
  lastCheckedAt: string | null;
};
