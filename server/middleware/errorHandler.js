/**
 * Global error handler middleware.
 * Catches unhandled errors and returns structured JSON responses.
 */
function errorHandler(err, req, res, _next) {
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);

  // SQLite constraint violations
  if (err.message && err.message.includes('UNIQUE constraint failed')) {
    return res.status(409).json({
      error: 'Conflict',
      message: 'This action has already been performed.',
    });
  }

  // SQLite foreign key violations
  if (err.message && err.message.includes('FOREIGN KEY constraint failed')) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Referenced resource does not exist.',
    });
  }

  // Default server error
  res.status(err.status || 500).json({
    error: err.status ? 'Request Error' : 'Internal Server Error',
    message: err.message || 'An unexpected error occurred.',
  });
}

module.exports = errorHandler;
