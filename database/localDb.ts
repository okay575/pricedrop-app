import { Platform } from 'react-native';

let db: any = null;

function getDb() {
  if (Platform.OS === 'web') return null;
  if (!db) {
    const SQLite = require('expo-sqlite');
    db = SQLite.openDatabaseSync('pricedrop.db');
  }
  return db;
}

export function setupDatabase() {
  const database = getDb();
  if (!database) return;

  database.execSync(`
    CREATE TABLE IF NOT EXISTS wishlist (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      current_price REAL NOT NULL,
      image_url TEXT,
      category TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  database.execSync(`
    CREATE TABLE IF NOT EXISTS price_cache (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id TEXT NOT NULL,
      price REAL NOT NULL,
      recorded_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

export function saveToWishlist(product: {
  id: string;
  name: string;
  description: string;
  current_price: number;
  image_url: string;
  category: string;
}) {
  const database = getDb();
  if (!database) return;
  database.runSync(
    `INSERT OR IGNORE INTO wishlist (id, name, description, current_price, image_url, category)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [product.id, product.name, product.description, product.current_price, product.image_url, product.category]
  );
}

export function removeFromWishlistDb(productId: string) {
  const database = getDb();
  if (!database) return;
  database.runSync(`DELETE FROM wishlist WHERE id = ?`, [productId]);
}

export function getWishlistFromDb() {
  const database = getDb();
  if (!database) return [];
  return database.getAllSync(`SELECT * FROM wishlist`);
}

export function savePriceCache(productId: string, price: number) {
  const database = getDb();
  if (!database) return;
  database.runSync(
    `INSERT INTO price_cache (product_id, price) VALUES (?, ?)`,
    [productId, price]
  );
}

export function getPriceCache(productId: string): number[] {
  const database = getDb();
  if (!database) return [];
  const rows = database.getAllSync(
    `SELECT price FROM price_cache WHERE product_id = ? ORDER BY recorded_at ASC`,
    [productId]
  ) as { price: number }[];
  return rows.map((r: { price: number }) => r.price);
}