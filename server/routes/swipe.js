/**
 * POST /api/swipe
 *
 * Records a like or pass and checks for mutual match.
 *
 * Uses a database TRANSACTION to ensure:
 *   1. The swipe is recorded atomically.
 *   2. If mutual, the match row is created in the same transaction.
 *   3. No inconsistent state if the server crashes mid-operation.
 *   4. UNIQUE constraints prevent duplicate swipes and matches
 *      even under simultaneous requests.
 *
 * Privacy enforcement:
 *   - Only reveals match: true when BOTH users have liked each other.
 *   - A "pass" on someone who liked the user returns match: false
 *     with NO indication that the other person liked them.
 */

const express = require('express');
const { getDb } = require('../db/database');
const { validateSwipe } = require('../middleware/validate');

const router = express.Router();

router.post('/', (req, res) => {
  const userId = req.currentUserId;
  const db = getDb();

  // ── Input Validation ─────────────────────────────────────────────
  const validationError = validateSwipe(req.body);
  if (validationError) {
    return res.status(400).json({
      error: 'Bad Request',
      message: validationError,
    });
  }

  const { profileId, action } = req.body;

  // ── Self-swipe Prevention ────────────────────────────────────────
  if (profileId === userId) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Cannot swipe on yourself.',
    });
  }

  // ── Profile Existence Check ──────────────────────────────────────
  const profile = db.prepare(
    'SELECT id, name, age, photo, bio, city, college, interests FROM users WHERE id = ? AND is_current = 0'
  ).get(profileId);

  if (!profile) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Profile with id ${profileId} does not exist.`,
    });
  }

  // ── Duplicate Swipe Check ────────────────────────────────────────
  const existingSwipe = db.prepare(
    'SELECT id FROM swipes WHERE swiper_id = ? AND swiped_id = ?'
  ).get(userId, profileId);

  if (existingSwipe) {
    return res.status(409).json({
      error: 'Conflict',
      message: 'You have already swiped on this profile.',
    });
  }

  // ── Record Swipe + Check Match (in transaction) ──────────────────
  let isMatch = false;
  let matchedProfile = null;

  const performSwipe = db.transaction(() => {
    // 1. Record the swipe
    db.prepare(
      'INSERT INTO swipes (swiper_id, swiped_id, action) VALUES (?, ?, ?)'
    ).run(userId, profileId, action);

    // 2. If this is a "like", check for mutual match
    if (action === 'like') {
      const reciprocal = db.prepare(
        'SELECT id FROM swipes WHERE swiper_id = ? AND swiped_id = ? AND action = ?'
      ).get(profileId, userId, 'like');

      if (reciprocal) {
        // Mutual like! Create match with canonical ordering (smaller id first)
        const user1 = Math.min(userId, profileId);
        const user2 = Math.max(userId, profileId);

        // INSERT OR IGNORE prevents duplicate match rows
        const result = db.prepare(
          'INSERT OR IGNORE INTO matches (user1_id, user2_id) VALUES (?, ?)'
        ).run(user1, user2);

        // Only flag as new match if a row was actually inserted
        if (result.changes > 0) {
          isMatch = true;
        }
      }
    }
  });

  performSwipe();

  // ── Build Response ───────────────────────────────────────────────
  if (isMatch) {
    matchedProfile = {
      id: profile.id,
      name: profile.name,
      age: profile.age,
      photo: profile.photo,
      bio: profile.bio,
      city: profile.city,
      college: profile.college,
      interests: profile.interests ? JSON.parse(profile.interests) : [],
    };
  }

  res.status(201).json({
    success: true,
    action,
    match: isMatch,
    matchedProfile,
  });
});

module.exports = router;
