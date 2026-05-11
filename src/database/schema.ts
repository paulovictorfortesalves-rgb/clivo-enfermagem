import { DATABASE_VERSION, DatabaseConnection } from './connection';

export async function configureDatabase(db: DatabaseConnection) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
  `);
}

export async function getDatabaseUserVersion(db: DatabaseConnection) {
  const versionRow = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version'
  );

  return versionRow?.user_version ?? 0;
}

export async function setDatabaseUserVersion(db: DatabaseConnection) {
  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}

export async function resetDatabase(db: DatabaseConnection) {
  await db.execAsync(`
    DROP TABLE IF EXISTS recent_items;
    DROP TABLE IF EXISTS recent_searches;
    DROP TABLE IF EXISTS favorites;
    DROP TABLE IF EXISTS items;
    DROP TABLE IF EXISTS categories;
  `);
}

export async function createTables(db: DatabaseConnection) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      icon TEXT NOT NULL,
      color TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS items (
      id TEXT PRIMARY KEY NOT NULL,
      category_id TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      content TEXT NOT NULL,
      type TEXT NOT NULL,
      patient_profile TEXT,
      tags TEXT NOT NULL,
      is_featured INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (category_id) REFERENCES categories(id)
    );

    CREATE TABLE IF NOT EXISTS favorites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_id TEXT NOT NULL UNIQUE,
      FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS recent_searches (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      query TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS recent_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      item_id TEXT NOT NULL,
      viewed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS content_metadata (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_items_category_id ON items(category_id);
    CREATE INDEX IF NOT EXISTS idx_items_is_featured ON items(is_featured);
    CREATE INDEX IF NOT EXISTS idx_items_patient_profile ON items(patient_profile);
    CREATE INDEX IF NOT EXISTS idx_favorites_item_id ON favorites(item_id);
    CREATE INDEX IF NOT EXISTS idx_recent_searches_created_at ON recent_searches(created_at);
    CREATE INDEX IF NOT EXISTS idx_recent_items_viewed_at ON recent_items(viewed_at);
    CREATE INDEX IF NOT EXISTS idx_content_metadata_updated_at ON content_metadata(updated_at);
  `);
}
