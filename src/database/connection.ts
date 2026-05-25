import * as SQLite from 'expo-sqlite';

export const DATABASE_NAME = 'clivo-enfermagem.db';
export const DATABASE_VERSION = 16;

let databasePromise: Promise<SQLite.SQLiteDatabase> | null = null;

export type DatabaseConnection = SQLite.SQLiteDatabase;

export function getDatabaseConnection() {
  if (!databasePromise) {
    databasePromise = SQLite.openDatabaseAsync(DATABASE_NAME);
  }

  return databasePromise;
}
