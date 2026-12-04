-- Esquema Cloudflare D1 (SQLite) para Sembrando Resiliencia A.C.
-- Soporta almacenamiento de estado institucional, instantáneas de auditoría, simulaciones y usuarios.

CREATE TABLE IF NOT EXISTS institutional_state (
  id TEXT PRIMARY KEY,
  payload_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS simulation_runs (
  id TEXT PRIMARY KEY,
  scenario_name TEXT NOT NULL,
  overall_before INTEGER NOT NULL,
  overall_after INTEGER NOT NULL,
  budget_impact_mxn REAL NOT NULL,
  can_continue_operating INTEGER NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_snapshots (
  id TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  author TEXT NOT NULL,
  resilience_score INTEGER NOT NULL,
  total_budget_mxn REAL NOT NULL,
  payload_json TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'director', 'meal', 'auditor', 'viewer')),
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  created_at TEXT NOT NULL
);
