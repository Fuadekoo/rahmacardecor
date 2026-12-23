/** Idempotent schema, applied by `npm run db:setup`. */
export const schema = [
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '', image TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft',
    createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
    categoryId TEXT REFERENCES categories(id), images TEXT NOT NULL DEFAULT '[]',
    specs TEXT NOT NULL DEFAULT '[]', price REAL, availability TEXT NOT NULL DEFAULT 'ask',
    featured INTEGER NOT NULL DEFAULT 0, sort INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft', createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, name TEXT NOT NULL,
    summary TEXT NOT NULL DEFAULT '', description TEXT NOT NULL DEFAULT '',
    benefits TEXT NOT NULL DEFAULT '[]', image TEXT NOT NULL DEFAULT '',
    featured INTEGER NOT NULL DEFAULT 0, sort INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft', createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS gallery (
    id TEXT PRIMARY KEY, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT '', kind TEXT NOT NULL DEFAULT 'project',
    image TEXT NOT NULL, beforeImage TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft',
    createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS testimonials (
    id TEXT PRIMARY KEY, author TEXT NOT NULL, vehicle TEXT NOT NULL DEFAULT '',
    quote TEXT NOT NULL, sort INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft', createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS branches (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, address TEXT NOT NULL DEFAULT '',
    landmark TEXT NOT NULL DEFAULT '', city TEXT NOT NULL DEFAULT '',
    phone TEXT NOT NULL DEFAULT '', whatsapp TEXT NOT NULL DEFAULT '',
    hours TEXT NOT NULL DEFAULT '[]', coordinates TEXT NOT NULL DEFAULT '',
    sort INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'draft',
    createdAt TEXT NOT NULL, updatedAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL,
    email TEXT NOT NULL DEFAULT '', vehicle TEXT NOT NULL DEFAULT '',
    topic TEXT NOT NULL DEFAULT '', message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new', createdAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY, mime TEXT NOT NULL, data BLOB NOT NULL, createdAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS admins (
    id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, passwordHash TEXT NOT NULL,
    createdAt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sessions (
    tokenHash TEXT PRIMARY KEY, adminId TEXT NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    expiresAt INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS attempts (key TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS attempts_key ON attempts (key, at)`,
  `CREATE INDEX IF NOT EXISTS products_category ON products (categoryId)`,
];
