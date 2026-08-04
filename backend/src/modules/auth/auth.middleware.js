import { verifyAndGetUserProfile } from './auth.service.js';

/**
 * Protected Route Middleware
 * Verifies Authorization Bearer Token header against Supabase Auth
 */
export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication token required. Please log in.',
        timestamp: new Date().toISOString()
      });
    }

    const token = authHeader.split(' ')[1];
    const user = await verifyAndGetUserProfile(token);
    
    // Attach verified user profile to request
    req.user = user;
    req.token = token;
    next();
  } catch (error) {
    return res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || 'Unauthorized access',
      timestamp: new Date().toISOString()
    });
  }
};
