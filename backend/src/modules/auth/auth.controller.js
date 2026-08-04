import { loginWithSupabase, logoutWithSupabase, verifyAndGetUserProfile } from './auth.service.js';

/**
 * POST /api/auth/login
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
        timestamp: new Date().toISOString()
      });
    }

    const authData = await loginWithSupabase({ email, password });

    return res.status(200).json({
      success: true,
      message: 'Login successful via Supabase Authentication',
      data: authData,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    if (error.isConfigError) {
      return res.status(500).json({
        success: false,
        message: error.message,
        errorType: 'CONFIGURATION_ERROR',
        timestamp: new Date().toISOString()
      });
    }

    return res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || 'Authentication failed',
      timestamp: new Date().toISOString()
    });
  }
};

/**
 * POST /api/auth/logout
 */
export const logout = async (req, res, next) => {
  try {
    const token = req.token;
    await logoutWithSupabase(token);

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to terminate session',
      timestamp: new Date().toISOString()
    });
  }
};

/**
 * GET /api/auth/me
 */
export const me = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'User profile retrieved successfully',
      data: {
        user: req.user
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: error.message || 'Session invalid or expired',
      timestamp: new Date().toISOString()
    });
  }
};
