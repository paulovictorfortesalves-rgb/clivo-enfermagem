import {
  bundledContentPack,
  retiredSeedCategoryIds,
  retiredSeedItemIds,
  seedCategoryMigrations,
  seedCategories,
  seedItems
} from '../data/seedContent';
import { medicationsSeed } from '../data/medications.seed';
import { getDatabaseConnection } from './connection';
import { setContentMetadata } from './metadata';
import { upsertMedication } from './medications';

export async function insertInitialData() {
  const db = await getDatabaseConnection();

  // Check if it's already seeded for this content pack version
  try {
    const activeVersion = await db.getFirstAsync<{ value: string }>(
      "SELECT value FROM content_metadata WHERE key = 'active_pack_version' LIMIT 1"
    );
    if (activeVersion?.value === bundledContentPack.version) {
      const itemCount = await db.getFirstAsync<{ count: number }>('SELECT count(*) as count FROM items');
      if (itemCount && itemCount.count > 0) {
        console.log(`[Database] Seeding skipped: already at version ${bundledContentPack.version}`);
        return;
      }
    }
  } catch (error) {
    console.log('[Database] Error checking metadata, proceeding with seed:', error);
  }

  console.log(`[Database] Seeding database version ${bundledContentPack.version}...`);

  await db.withTransactionAsync(async () => {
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

    for (const medication of medicationsSeed) {
      await upsertMedication(medication);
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
  });

  console.log('[Database] Seeding completed successfully.');
}
