import {
  bundledContentPack,
  retiredSeedCategoryIds,
  retiredSeedItemIds,
  seedCategoryMigrations,
  seedCategories,
  seedItems
} from '../data/seedContent';
import { getDatabaseConnection } from './connection';
import { setContentMetadata } from './metadata';

export async function insertInitialData() {
  const db = await getDatabaseConnection();

  for (const category of seedCategories) {
    await db.runAsync(
      `INSERT INTO categories (id, name, icon, color)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name,
         icon = excluded.icon,
         color = excluded.color`,
      [category.id, category.name, category.icon, category.color]
    );
  }

  for (const migration of seedCategoryMigrations) {
    await db.runAsync(
      'UPDATE items SET category_id = ? WHERE category_id = ?',
      [migration.to, migration.from]
    );
  }

  for (const item of seedItems) {
    await db.runAsync(
      `INSERT INTO items
        (id, category_id, title, subtitle, content, type, patient_profile, tags, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         category_id = excluded.category_id,
         title = excluded.title,
         subtitle = excluded.subtitle,
         content = excluded.content,
         type = excluded.type,
         patient_profile = excluded.patient_profile,
         tags = excluded.tags,
         is_featured = excluded.is_featured`,
      [
        item.id,
        item.category_id,
        item.title,
        item.subtitle,
        item.content,
        item.type,
        item.patient_profile,
        item.tags,
        item.is_featured
      ]
    );
  }

  for (const itemId of retiredSeedItemIds) {
    await db.runAsync('DELETE FROM items WHERE id = ?', [itemId]);
  }

  for (const categoryId of retiredSeedCategoryIds) {
    await db.runAsync(
      `DELETE FROM categories
       WHERE id = ?
         AND NOT EXISTS (
           SELECT 1 FROM items WHERE category_id = ?
         )`,
      [categoryId, categoryId]
    );
  }

  await setContentMetadata('active_pack_id', bundledContentPack.id);
  await setContentMetadata('active_pack_version', bundledContentPack.version);
}
