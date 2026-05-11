import {
  Category,
  ClinicalItem,
  PatientProfileName,
  RecentItem,
  RecentSearch
} from '../types/content';
import { getDatabaseConnection } from './connection';

const CATEGORY_ORDER_FOR_CATEGORIES = `
  CASE id
    WHEN 'evolucoes' THEN 1
    WHEN 'admissoes' THEN 2
    WHEN 'altas' THEN 3
    WHEN 'anotacoes' THEN 4
    WHEN 'calculadoras' THEN 5
    WHEN 'escalas' THEN 6
    WHEN 'procedimentos' THEN 7
    WHEN 'medicamentos' THEN 8
    WHEN 'protocolos' THEN 9
    ELSE 99
  END
`;

const CATEGORY_ORDER_FOR_ITEMS = `
  CASE categories.id
    WHEN 'evolucoes' THEN 1
    WHEN 'admissoes' THEN 2
    WHEN 'altas' THEN 3
    WHEN 'anotacoes' THEN 4
    WHEN 'calculadoras' THEN 5
    WHEN 'escalas' THEN 6
    WHEN 'procedimentos' THEN 7
    WHEN 'medicamentos' THEN 8
    WHEN 'protocolos' THEN 9
    ELSE 99
  END
`;

const ITEM_SELECT = `
  SELECT
    items.id,
    items.category_id,
    categories.name as category_name,
    categories.color as category_color,
    items.title,
    items.subtitle,
    items.content,
    items.type,
    items.patient_profile,
    items.tags,
    items.is_featured
  FROM items
  INNER JOIN categories ON categories.id = items.category_id
`;

export async function getCategories(): Promise<Category[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<Category>(
    `SELECT id, name, icon, color
     FROM categories
     ORDER BY ${CATEGORY_ORDER_FOR_CATEGORIES}, name ASC`
  );
}

export async function getCategoryById(
  categoryId: string
): Promise<Category | null> {
  const db = await getDatabaseConnection();
  const category = await db.getFirstAsync<Category>(
    'SELECT id, name, icon, color FROM categories WHERE id = ? LIMIT 1',
    [categoryId]
  );

  return category ?? null;
}

export async function getItems(): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     ORDER BY ${CATEGORY_ORDER_FOR_ITEMS}, items.title ASC`
  );
}

export async function getItemsByCategory(
  categoryId: string
): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     WHERE items.category_id = ?
     ORDER BY items.title ASC`,
    [categoryId]
  );
}

export async function searchItemsByCategory(
  categoryId: string,
  query: string,
  patientProfile?: PatientProfileName
): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();
  const term = query.trim();
  const params: string[] = [categoryId];
  const filters = ['items.category_id = ?'];

  if (term) {
    const like = `%${term}%`;
    filters.push(`(
      items.title LIKE ?
      OR items.subtitle LIKE ?
      OR items.content LIKE ?
      OR items.tags LIKE ?
      OR items.type LIKE ?
      OR items.patient_profile LIKE ?
    )`);
    params.push(like, like, like, like, like, like);
  }

  if (patientProfile) {
    filters.push('items.patient_profile = ?');
    params.push(patientProfile);
  }

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     WHERE ${filters.join(' AND ')}
     ORDER BY items.title ASC`,
    params
  );
}

export async function getItemById(
  itemId: string
): Promise<ClinicalItem | null> {
  const db = await getDatabaseConnection();

  const item = await db.getFirstAsync<ClinicalItem>(
    `${ITEM_SELECT}
     WHERE items.id = ?
     LIMIT 1`,
    [itemId]
  );

  return item ?? null;
}

export async function getFeaturedItems(): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     WHERE items.is_featured = 1
     ORDER BY items.title ASC
     LIMIT 8`
  );
}

export const getQuickItems = getFeaturedItems;

export async function searchItems(
  query: string,
  options: { saveRecent?: boolean } = {}
): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();
  const term = query.trim();

  if (!term) {
    return getItems();
  }

  if (options.saveRecent) {
    await registerRecentSearch(term);
  }

  const like = `%${term}%`;

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     WHERE items.title LIKE ?
        OR items.subtitle LIKE ?
        OR items.content LIKE ?
        OR items.tags LIKE ?
        OR items.type LIKE ?
        OR items.patient_profile LIKE ?
        OR categories.name LIKE ?
     ORDER BY ${CATEGORY_ORDER_FOR_ITEMS}, items.title ASC
     LIMIT 50`,
    [like, like, like, like, like, like, like]
  );
}

export async function getFavoriteItems(): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     INNER JOIN favorites ON favorites.item_id = items.id
     ORDER BY favorites.id DESC`
  );
}

export async function getFavoriteIds(): Promise<string[]> {
  const db = await getDatabaseConnection();
  const rows = await db.getAllAsync<{ item_id: string }>(
    'SELECT item_id FROM favorites'
  );

  return rows.map((row) => row.item_id);
}

export async function toggleFavorite(itemId: string): Promise<boolean> {
  const db = await getDatabaseConnection();
  const favorite = await db.getFirstAsync<{ item_id: string }>(
    'SELECT item_id FROM favorites WHERE item_id = ?',
    [itemId]
  );

  if (favorite) {
    await db.runAsync('DELETE FROM favorites WHERE item_id = ?', [itemId]);
    return false;
  }

  await db.runAsync('INSERT INTO favorites (item_id) VALUES (?)', [itemId]);
  return true;
}

export async function registerRecentSearch(query: string) {
  const db = await getDatabaseConnection();
  const term = query.trim();

  if (!term) {
    return;
  }

  await db.runAsync('DELETE FROM recent_searches WHERE query = ?', [term]);
  await db.runAsync('INSERT INTO recent_searches (query) VALUES (?)', [term]);
  await db.runAsync(`
    DELETE FROM recent_searches
    WHERE id NOT IN (
      SELECT id FROM recent_searches
      ORDER BY created_at DESC, id DESC
      LIMIT 10
    )
  `);
}

export async function getRecentSearches(
  limit = 10
): Promise<RecentSearch[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<RecentSearch>(
    `SELECT id, query, created_at
     FROM recent_searches
     ORDER BY created_at DESC, id DESC
     LIMIT ?`,
    [limit]
  );
}

export async function registerRecentItem(itemId: string) {
  const db = await getDatabaseConnection();

  await db.runAsync('DELETE FROM recent_items WHERE item_id = ?', [itemId]);
  await db.runAsync('INSERT INTO recent_items (item_id) VALUES (?)', [itemId]);
  await db.runAsync(`
    DELETE FROM recent_items
    WHERE id NOT IN (
      SELECT id FROM recent_items
      ORDER BY viewed_at DESC, id DESC
      LIMIT 10
    )
  `);
}

export async function getRecentItemRows(limit = 10): Promise<RecentItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<RecentItem>(
    `SELECT id, item_id, viewed_at
     FROM recent_items
     ORDER BY viewed_at DESC, id DESC
     LIMIT ?`,
    [limit]
  );
}

export async function getRecentItems(limit = 10): Promise<ClinicalItem[]> {
  const db = await getDatabaseConnection();

  return db.getAllAsync<ClinicalItem>(
    `${ITEM_SELECT}
     INNER JOIN recent_items ON recent_items.item_id = items.id
     ORDER BY recent_items.viewed_at DESC, recent_items.id DESC
     LIMIT ?`,
    [limit]
  );
}
