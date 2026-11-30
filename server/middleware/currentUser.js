/**
 * Current User Middleware
 *
 * Injects the hardcoded current user (Kabir, id=1) into every request.
 * No external auth is needed per the assignment spec.
 */
function currentUser(req, res, next) {
  req.currentUserId = 1;
  next();
}

module.exports = currentUser;
