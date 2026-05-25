import { DATABASE_VERSION, getDatabaseConnection } from './connection';
import { insertInitialData } from './seed';
import {
  configureDatabase,
  createTables,
  ensureMedicationColumns,
  getDatabaseUserVersion,
  resetDatabase,
  setDatabaseUserVersion
} from './schema';

export async function initializeDatabase() {
  console.log('[Database] initializeDatabase called');
  const db = await getDatabaseConnection();
  console.log('[Database] getDatabaseConnection resolved');

  await configureDatabase(db);
  console.log('[Database] configureDatabase finished');

  const currentVersion = await getDatabaseUserVersion(db);
  console.log('[Database] currentVersion checked:', currentVersion, 'target:', DATABASE_VERSION);

  if (currentVersion < DATABASE_VERSION) {
    console.log('[Database] resetting database...');
    await resetDatabase(db);
    console.log('[Database] database reset finished');
  }

  await createTables(db);
  console.log('[Database] createTables finished');
  
  await ensureMedicationColumns(db);
  console.log('[Database] ensureMedicationColumns finished');
  
  await insertInitialData();
  console.log('[Database] insertInitialData finished');
  
  await setDatabaseUserVersion(db);
  console.log('[Database] setDatabaseUserVersion finished, initializeDatabase complete');
}

export { insertInitialData } from './seed';
export {
  getContentMetadata,
  setContentMetadata
} from './metadata';
export {
  getCategories,
  getCategoryById,
  getFavoriteIds,
  getFavoriteItems,
  getFeaturedItems,
  getItemById,
  getItems,
  getItemsByCategory,
  getQuickItems,
  getRecentItemRows,
  getRecentItems,
  getRecentSearches,
  registerRecentItem,
  registerRecentSearch,
  searchItems,
  searchItemsByCategory,
  toggleFavorite
} from './queries';
export {
  getMedicationById,
  getMedications,
  importMedicationRecords,
  searchMedications,
  upsertMedication
} from './medications';
