/**
 * GET /api/feed
 *
 * Returns profiles the current user has NOT yet swiped on.
 *
 * Privacy enforcement:
 *   - NEVER reveals who has liked the current user.
 *   - NEVER sorts or filters by incoming likes.
 *   - Only excludes profiles the current user has already swiped on.
 */

const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

router.get('/', (req, res) => {
  const userId = req.currentUserId;
  const db = getDb();

  // Fetch profiles the user has NOT swiped on, excluding themselves
  const profiles = db.prepare(`
    SELECT id, name, age, photo, bio, city, college, interests
    FROM users
    WHERE is_current = 0
      AND id NOT IN (
        SELECT swiped_id FROM swipes WHERE swiper_id = ?
      )
    ORDER BY id ASC
  `).all(userId);

  // Parse interests JSON for each profile
  const parsed = profiles.map((p) => ({
    ...p,
    interests: p.interests ? JSON.parse(p.interests) : [],
  }));

  res.json({
    profiles: parsed,
    remaining: parsed.length,
  });
});

module.exports = router;
