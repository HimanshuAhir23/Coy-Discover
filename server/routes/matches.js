/**
 * GET /api/matches
 *
 * Returns the current user's mutual matches only.
 *
 * Privacy enforcement:
 *   - Only returns profiles where BOTH users have liked each other
 *     (confirmed by the existence of a row in the matches table).
 *   - Never exposes one-sided likes.
 */

const express = require('express');
const { getDb } = require('../db/database');

const router = express.Router();

router.get('/', (req, res) => {
  const userId = req.currentUserId;
  const db = getDb();

  // Find all matches involving the current user and join with the OTHER user's profile
  const matches = db.prepare(`
    SELECT
      m.id         AS matchId,
      m.created_at AS matchedAt,
      u.id         AS profileId,
      u.name,
      u.age,
      u.photo,
      u.bio,
      u.city,
      u.college,
      u.interests
    FROM matches m
    JOIN users u ON u.id = CASE
      WHEN m.user1_id = ? THEN m.user2_id
      ELSE m.user1_id
    END
    WHERE m.user1_id = ? OR m.user2_id = ?
    ORDER BY m.created_at DESC
  `).all(userId, userId, userId);

  // Parse interests JSON
  const parsed = matches.map((m) => ({
    id: m.matchId,
    matchedAt: m.matchedAt,
    profile: {
      id: m.profileId,
      name: m.name,
      age: m.age,
      photo: m.photo,
      bio: m.bio,
      city: m.city,
      college: m.college,
      interests: m.interests ? JSON.parse(m.interests) : [],
    },
  }));

  res.json({
    matches: parsed,
    total: parsed.length,
  });
});

module.exports = router;
