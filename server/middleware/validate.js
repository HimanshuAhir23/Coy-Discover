/**
 * Validation helpers for API request data.
 */

/**
 * Validate the POST /api/swipe request body.
 * Returns an error message string or null if valid.
 */
function validateSwipe(body) {
  const { profileId, action } = body || {};

  if (profileId === undefined || profileId === null) {
    return 'Missing required field: profileId';
  }

  if (typeof profileId !== 'number' || !Number.isInteger(profileId) || profileId < 1) {
    return 'profileId must be a positive integer';
  }

  if (!action) {
    return 'Missing required field: action';
  }

  if (action !== 'like' && action !== 'pass') {
    return 'action must be "like" or "pass"';
  }

  return null;
}

module.exports = { validateSwipe };
