import { DATABASE_VERSION, getDatabaseConnection } from './connection';
import { insertInitialData } from './seed';
import {
  configureDatabase,
  createTables,
  getDatabaseUserVersion,
  resetDatabase,
  setDatabaseUserVersion
} from './schema';

export async function initializeDatabase() {
  const db = await getDatabaseConnection();

  await configureDatabase(db);

  const currentVersion = await getDatabaseUserVersion(db);

  if (currentVersion < DATABASE_VERSION) {
    await resetDatabase(db);
  }

  await createTables(db);
  await insertInitialData();
  await setDatabaseUserVersion(db);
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
