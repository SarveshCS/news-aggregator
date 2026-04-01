// Database schema and initialization for Neon PostgreSQL
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let _sql: NeonQueryFunction<false, false> | null = null;

export function sql() {
  if (!_sql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("DATABASE_URL is not set");
    _sql = neon(url);
  }
  return _sql;
}

export async function initDatabase() {
  const db = sql();
  await db`
    CREATE TABLE IF NOT EXISTS news (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      url TEXT,
      source TEXT,
      image TEXT,
      category TEXT DEFAULT 'general',
      tags TEXT[] DEFAULT '{}',
      content_hash TEXT NOT NULL UNIQUE,
      published_at TIMESTAMPTZ DEFAULT NOW(),
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `;
  // Add url column to existing tables that predate this field
  await db`ALTER TABLE news ADD COLUMN IF NOT EXISTS url TEXT`;
}
