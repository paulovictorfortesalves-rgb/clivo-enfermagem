import { bundledContentPack } from '../data/seedContent';
import {
  getContentMetadata,
  setContentMetadata
} from './contentService';
import {
  ContentPackManifest,
  InstalledContentState
} from '../types/contentPack';

const LAST_CHECKED_AT_KEY = 'content_last_checked_at';

export async function getInstalledContentState(): Promise<InstalledContentState> {
  const [activePackId, activeVersion, lastCheckedAt] = await Promise.all([
    getContentMetadata('active_pack_id'),
    getContentMetadata('active_pack_version'),
    getContentMetadata(LAST_CHECKED_AT_KEY)
  ]);

  return {
    activePackId: activePackId ?? bundledContentPack.id,
    activeVersion: activeVersion ?? bundledContentPack.version,
    lastCheckedAt
  };
}

export function getBundledContentManifest(): ContentPackManifest {
  const { categories, items, patientProfiles, retiredItemIds, ...manifest } =
    bundledContentPack;

  return manifest;
}

export async function markContentUpdateCheck(date = new Date()) {
  await setContentMetadata(LAST_CHECKED_AT_KEY, date.toISOString());
}

export async function listAvailableContentManifests(): Promise<
  ContentPackManifest[]
> {
  await markContentUpdateCheck();

  return [getBundledContentManifest()];
}
