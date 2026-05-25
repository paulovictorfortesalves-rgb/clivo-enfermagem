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
  // Desativar chaves estrangeiras temporariamente para evitar deleção em cascata nas tabelas de usuário
  await db.execAsync('PRAGMA foreign_keys = OFF;');
  try {
    await db.execAsync(`
      DROP TABLE IF EXISTS medications;
      DROP TABLE IF EXISTS items;
      DROP TABLE IF EXISTS categories;
      DROP TABLE IF EXISTS content_metadata;
    `);
  } finally {
    // Reativar chaves estrangeiras
    await db.execAsync('PRAGMA foreign_keys = ON;');
  }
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

    CREATE TABLE IF NOT EXISTS medications (
      id TEXT PRIMARY KEY NOT NULL,
      grupo TEXT NOT NULL,
      nome_farmaco TEXT NOT NULL,
      nomes_comerciais TEXT NOT NULL,
      indicacao_resumo TEXT NOT NULL,
      efeitos_adversos_principais TEXT NOT NULL,
      dose_usual_referencia TEXT NOT NULL,
      vias_administracao TEXT NOT NULL,
      preparo_diluicao TEXT NOT NULL,
      pode_diluir_em_sf09 TEXT NOT NULL,
      observacao_sobre_soro TEXT NOT NULL,
      cuidados_rapidos_enfermagem TEXT NOT NULL,
      alto_risco INTEGER NOT NULL DEFAULT 0,
      controlado INTEGER NOT NULL DEFAULT 0,
      antimicrobiano INTEGER NOT NULL DEFAULT 0,
      possui_calculadora_dose INTEGER NOT NULL DEFAULT 0,
      tipo_calculadora_dose TEXT,
      fonte TEXT NOT NULL,
      fontes_clinicas TEXT,
      nivel_confianca TEXT NOT NULL DEFAULT 'pendente',
      revisado_por TEXT,
      data_revisao TEXT,
      ultima_revisao TEXT NOT NULL,
      status_revisao TEXT NOT NULL,
      tags TEXT NOT NULL,
      faixa_dose_segura TEXT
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
    CREATE INDEX IF NOT EXISTS idx_medications_grupo ON medications(grupo);
    CREATE INDEX IF NOT EXISTS idx_medications_nome_farmaco ON medications(nome_farmaco);
    CREATE INDEX IF NOT EXISTS idx_medications_flags ON medications(alto_risco, controlado, antimicrobiano);
    CREATE INDEX IF NOT EXISTS idx_content_metadata_updated_at ON content_metadata(updated_at);
  `);
}

export async function ensureMedicationColumns(db: DatabaseConnection) {
  const rows = await db.getAllAsync<{ name: string }>('PRAGMA table_info(medications)');
  const columns = new Set(rows.map((row) => row.name));
  const additions = [
    { name: 'fontes_clinicas', sql: 'ALTER TABLE medications ADD COLUMN fontes_clinicas TEXT' },
    { name: 'nivel_confianca', sql: "ALTER TABLE medications ADD COLUMN nivel_confianca TEXT NOT NULL DEFAULT 'pendente'" },
    { name: 'revisado_por', sql: 'ALTER TABLE medications ADD COLUMN revisado_por TEXT' },
    { name: 'data_revisao', sql: 'ALTER TABLE medications ADD COLUMN data_revisao TEXT' },
    { name: 'faixa_dose_segura', sql: 'ALTER TABLE medications ADD COLUMN faixa_dose_segura TEXT' }
  ];

  for (const addition of additions) {
    if (!columns.has(addition.name)) {
      await db.execAsync(addition.sql);
    }
  }

  await db.execAsync(`
    CREATE INDEX IF NOT EXISTS idx_medications_nivel_confianca ON medications(nivel_confianca);
    CREATE INDEX IF NOT EXISTS idx_medications_status_revisao ON medications(status_revisao);
  `);
}
