import type { SQLiteDatabase } from 'expo-sqlite';

import { getSettings } from '../services/settings';
import { emonosCategories, emonosProducts } from './emonosCatalog';

/** Inner catalog insert shared by migrations and the permission-checked manual importer. */
export async function insertEmonosCatalog(db: SQLiteDatabase) {
  const categoryIds = new Map<string, number>();
  for (const [key, name] of Object.entries(emonosCategories)) {
    await db.runAsync(
      'INSERT INTO categories (category_name) VALUES (?) ON CONFLICT(category_name) DO NOTHING', name
    );
    const category = await db.getFirstAsync<{ category_id: number }>(
      'SELECT category_id FROM categories WHERE category_name = ? AND is_active = 1', name
    );
    if (category) categoryIds.set(key, category.category_id);
  }

  let added = 0;
  const { default_min_stock } = await getSettings(db);
  for (const [brand, generic, strength, form, unit, category, price, rx] of Object.values(emonosProducts)) {
    const categoryId = categoryIds.get(category);
    if (categoryId === undefined) continue;
    const result = await db.runAsync(
      `INSERT INTO medicines (category_id, brand_name, generic_name, strength, dosage_form, unit,
                              selling_price, min_stock_level, requires_prescription)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT DO NOTHING`,
      categoryId, brand, generic, strength, form, unit, price, default_min_stock, rx ? 1 : 0
    );
    added += result.changes;
  }
  return added;
}
