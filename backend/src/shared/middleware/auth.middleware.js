/**
 * JWT Authentication Middleware Skeleton
 * Sprint 1 Foundation - Placeholder middleware only
 */

export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    // In Sprint 1, pass along with dummy payload for testing
    req.user = { id: 'dummy-user-id', role: 'OPERATOR' };
    return next();
  }

  // Token validation skeleton
  req.user = { id: 'authenticated-user-id', role: 'OPERATOR' };
  next();
};
