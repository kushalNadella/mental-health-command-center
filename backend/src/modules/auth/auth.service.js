import { getSupabaseClient } from '../../config/supabase.js';

/**
 * Authenticate user with Supabase Auth using email and password
 */
export const loginWithSupabase = async ({ email, password }) => {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    const authError = new Error(error.message || 'Authentication failed');
    authError.statusCode = error.status || 401;
    throw authError;
  }

  const { user, session } = data;

  return {
    user: {
      id: user.id,
      email: user.email,
      role: user.app_metadata?.role || user.user_metadata?.role || 'OPERATOR',
      name: user.user_metadata?.name || user.email.split('@')[0],
      lastSignIn: user.last_sign_in_at,
    },
    token: session.access_token,
    refreshToken: session.refresh_token,
    expiresAt: session.expires_at,
  };
};

/**
 * Revoke active Supabase authentication session
 */
export const logoutWithSupabase = async (token) => {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.admin?.signOut?.(token) || await supabase.auth.signOut();
  
  if (error) {
    console.warn('[Supabase Logout Warning]', error.message);
  }
  return { success: true };
};

/**
 * Verify JWT token and retrieve current user details from Supabase Auth
 */
export const verifyAndGetUserProfile = async (token) => {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    const authError = new Error('Invalid or expired authentication session');
    authError.statusCode = 401;
    throw authError;
  }

  const { user } = data;

  return {
    id: user.id,
    email: user.email,
    role: user.app_metadata?.role || user.user_metadata?.role || 'OPERATOR',
    name: user.user_metadata?.name || user.email.split('@')[0],
    lastSignIn: user.last_sign_in_at,
  };
};
