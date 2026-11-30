/**
 * Coy Discover — Database Connection (sql.js)
 *
 * Uses sql.js (pure JS/WASM SQLite) instead of better-sqlite3
 * to avoid native compilation dependencies.
 *
 * Provides a wrapper class with an API similar to better-sqlite3
 * so route code stays clean and readable:
 *   db.prepare(sql).all(params)   → array of row objects
 *   db.prepare(sql).get(params)   → single row object or undefined
 *   db.prepare(sql).run(params)   → { changes: N }
 *   db.transaction(fn)            → wrapped function with BEGIN/COMMIT/ROLLBACK
 *   db.exec(sql)                  → execute raw SQL
 *
 * Auto-persists to disk after every write operation.
 */

const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.VERCEL
  ? '/tmp/coy.db'
  : path.join(__dirname, 'coy.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

let wrapper = null;
let initPromise = null;

// ── PreparedStatement wrapper ──────────────────────────────────────
class PreparedStatement {
  constructor(dbWrapper, sql) {
    this._db = dbWrapper;
    this._sql = sql;
  }

  /**
   * Execute query and return all rows as an array of objects.
   * Supports positional params: .all(val1, val2)
   */
  all(...params) {
    const db = this._db._raw;
    const stmt = db.prepare(this._sql);
    if (params.length > 0) stmt.bind(params);
    const rows = [];
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
    return rows;
  }

  /**
   * Execute query and return the first row, or undefined.
   */
  get(...params) {
    const rows = this.all(...params);
    return rows.length > 0 ? rows[0] : undefined;
  }

  /**
   * Execute a write statement (INSERT/UPDATE/DELETE).
   * Auto-saves to disk after execution.
   * Returns { changes: numberOfRowsAffected }
   */
  run(...params) {
    const db = this._db._raw;
    db.run(this._sql, params);
    const changes = db.getRowsModified();
    if (!this._db._inTransaction) this._db._save();
    return { changes };
  }
}

// ── DatabaseWrapper ────────────────────────────────────────────────
class DatabaseWrapper {
  constructor(rawDb) {
    this._raw = rawDb;
    this._inTransaction = false;
  }

  prepare(sql) {
    return new PreparedStatement(this, sql);
  }

  exec(sql) {
    this._raw.run(sql);
    if (!this._inTransaction) this._save();
  }

  pragma(str) {
    try {
      this._raw.run(`PRAGMA ${str};`);
    } catch (_) {
      // Some pragmas may not be supported by sql.js, silently skip
    }
  }

  /**
   * Wraps a function in a BEGIN/COMMIT transaction.
   * On error, ROLLBACK is performed and the error is re-thrown.
   * Defers disk persistence until after COMMIT succeeds.
   */
  transaction(fn) {
    const self = this;
    return function (...args) {
      self._raw.run('BEGIN TRANSACTION;');
      self._inTransaction = true;
      try {
        const result = fn(...args);
        self._raw.run('COMMIT;');
        self._inTransaction = false;
        self._save();
        return result;
      } catch (e) {
        self._inTransaction = false;
        self._raw.run('ROLLBACK;');
        throw e;
      }
    };
  }

  close() {
    this._save();
    this._raw.close();
  }

  _save() {
    const data = this._raw.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

// ── Public API ─────────────────────────────────────────────────────

/**
 * Initialize and return the database wrapper.
 * Must be called with await on first use.
 * Subsequent calls return the cached instance.
 */
async function initDb() {
  if (wrapper) return wrapper;

  if (!initPromise) {
    initPromise = (async () => {
      const wasmPath = require.resolve('sql.js/dist/sql-wasm.wasm');
      const SQL = await initSqlJs({
        locateFile: () => wasmPath,
      });

      let rawDb;
      if (fs.existsSync(DB_PATH)) {
        const fileBuffer = fs.readFileSync(DB_PATH);
        rawDb = new SQL.Database(fileBuffer);
      } else {
        rawDb = new SQL.Database();
      }

      wrapper = new DatabaseWrapper(rawDb);

      // Enable foreign keys
      wrapper.pragma('foreign_keys = ON');

      // Apply schema (IF NOT EXISTS makes it safe to re-run)
      const schema = fs.readFileSync(SCHEMA_PATH, 'utf-8');
      // sql.js run() doesn't support multi-statement; use exec()
      rawDb.exec(schema);

      // Auto-seed if empty (e.g., Vercel /tmp cold start or fresh DB)
      const countRows = wrapper.prepare('SELECT COUNT(*) AS count FROM users').get();
      if (!countRows || countRows.count === 0) {
        const { seedRawDb } = require('./seed');
        seedRawDb(rawDb, { quiet: true });
      }

      wrapper._save();

      return wrapper;
    })();
  }

  return initPromise;
}

/**
 * Get the database wrapper synchronously.
 * Only call after initDb() has resolved.
 * Throws if database hasn't been initialized yet.
 */
function getDb() {
  if (!wrapper) {
    throw new Error('Database not initialized. Call await initDb() first.');
  }
  return wrapper;
}

/**
 * Close the database connection.
 */
function closeDb() {
  if (wrapper) {
    wrapper.close();
    wrapper = null;
    initPromise = null;
  }
}

module.exports = { initDb, getDb, closeDb, DB_PATH };
