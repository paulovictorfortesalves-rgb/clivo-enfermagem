import { getDatabaseConnection } from './connection';

export async function getContentMetadata(key: string) {
  const db = await getDatabaseConnection();
  const row = await db.getFirstAsync<{ value: string }>(
    'SELECT value FROM content_metadata WHERE key = ? LIMIT 1',
    [key]
  );

  return row?.value ?? null;
}

export async function setContentMetadata(key: string, value: string) {
  const db = await getDatabaseConnection();

  await db.runAsync(
    `INSERT INTO content_metadata (key, value, updated_at)
     VALUES (?, ?, CURRENT_TIMESTAMP)
     ON CONFLICT(key) DO UPDATE SET
       value = excluded.value,
       updated_at = CURRENT_TIMESTAMP`,
    [key, value]
  );
}
