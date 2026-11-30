/**
 * Coy Discover — Express Server
 *
 * Backend for the Coy Discover tab assignment.
 * Serves three API endpoints:
 *   GET  /api/feed    — profiles the user hasn't swiped on
 *   POST /api/swipe   — record a like/pass, detect mutual matches
 *   GET  /api/matches — the user's mutual matches
 */

const express = require('express');
const cors = require('cors');

const currentUser = require('./middleware/currentUser');
const errorHandler = require('./middleware/errorHandler');

const feedRoutes = require('./routes/feed');
const swipeRoutes = require('./routes/swipe');
const matchesRoutes = require('./routes/matches');

const { initDb, closeDb } = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(async (_req, _res, next) => {
  try {
    await initDb();
    next();
  } catch (err) {
    next(err);
  }
});
app.use(currentUser);

// ── API Routes ─────────────────────────────────────────────────────
app.use('/api/feed', feedRoutes);
app.use('/api/swipe', swipeRoutes);
app.use('/api/matches', matchesRoutes);

// ── Health check ───────────────────────────────────────────────────
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Error Handler (must be last) ───────────────────────────────────
app.use(errorHandler);

// ── Start Server (async to initialize sql.js WASM) ────────────────
async function start() {
  await initDb();
  console.log('  Database initialized.');

  const server = app.listen(PORT, () => {
    console.log(`\n  Coy Discover API running on http://localhost:${PORT}`);
    console.log(`  Endpoints:`);
    console.log(`    GET  /api/feed`);
    console.log(`    POST /api/swipe`);
    console.log(`    GET  /api/matches`);
    console.log(`    GET  /api/health\n`);
  });

  // ── Graceful Shutdown ────────────────────────────────────────────
  const shutdown = () => {
    console.log('\n  Shutting down gracefully...');
    closeDb();
    server.close(() => {
      console.log('  Server closed.');
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

if (require.main === module) {
  start().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}

module.exports = app;
module.exports.initDb = initDb;
